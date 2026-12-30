import { prisma } from '../config/prisma';
import { AI_SOURCE_PREFIX, generateFreshQuestions } from './aiQuestionService';

/**
 * Pengambilan soal latihan untuk siswa (POST /ptn/practice/start).
 * - Soal diacak dan diutamakan yang BELUM pernah dikerjakan siswa ini
 *   (dibaca dari TryoutSession bertipe LATIHAN_*, tanpa tabel baru).
 * - Kalau stok habis, soal baru dibuat Gemini, disimpan ke bank, lalu dipakai
 *   (dibatasi AI_DAILY_LIMIT soal per hari untuk seluruh aplikasi).
 * - Kalau masih kurang, soal lama diulang supaya sesi tetap terisi.
 * Kunci jawaban dan pembahasan TIDAK ikut dikirim.
 */

export const PRACTICE_TYPE_PREFIX = 'LATIHAN_';
const MAX_COUNT = 20;

/** Kategori di bank: SNBT disimpan sebagai "snbt" (arsip lama bisa "utbk"). */
export const bankCategories = (category: string): string[] => {
  const c = category.toLowerCase();
  return c === 'snbt' || c === 'utbk' ? ['snbt', 'utbk'] : [c];
};

/** Nama subtes dibandingkan tanpa huruf besar, spasi ganda, dan kata "dalam". */
const norm = (s: string) => s.toLowerCase().replace(/\bdalam\b/g, ' ').replace(/\s+/g, ' ').trim();

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Soal arsip yang rusak saat diambil dari PDF tidak dikirim ke siswa: pilihan kosong/ganda,
 * kurang dari 3 pilihan, atau bergantung pada gambar/tabel yang tidak ikut terbawa.
 * (Arsip 1.051 soal: ±223 tersaring, API_CONTRACT bagian 22.)
 */
const BUTUH_GAMBAR =
  /(gambar|grafik|diagram|tabel|bagan|denah)\s+(berikut|di ?bawah|di ?atas|ini)|perhatikan\s+(gambar|grafik|diagram|tabel|bagan|matriks|denah)|berikut adalah data|data berikut|gambar selanjutnya|grafik fungsi|matriks berikut/i;

export function soalLayak(question: string, optionsJson: string): boolean {
  let options: unknown;
  try {
    options = JSON.parse(optionsJson);
  } catch {
    return false;
  }
  if (!Array.isArray(options) || options.length < 3) return false;
  const opts = options.map((o) => (typeof o === 'string' ? o.trim() : ''));
  if (opts.some((o) => o === '') || new Set(opts).size < opts.length) return false;
  return !BUTUH_GAMBAR.test(question);
}

/** Nama subtes baku di bank yang cocok dengan nama dari frontend, atau null. */
export async function resolveSubtest(category: string, subtest: string): Promise<string | null> {
  const rows = await prisma.questionBank.findMany({
    where: { category: { in: bankCategories(category) } },
    distinct: ['subtest'],
    select: { subtest: true }
  });
  const target = norm(subtest);
  return rows.find((r) => norm(r.subtest) === target)?.subtest ?? null;
}

/** Id soal yang pernah dijawab siswa di latihan. */
async function answeredIds(profileId: string): Promise<Set<string>> {
  const sessions = await prisma.tryoutSession.findMany({
    where: { profileId, type: { startsWith: PRACTICE_TYPE_PREFIX } },
    select: { answersJson: true }
  });
  const ids = new Set<string>();
  for (const s of sessions) {
    try {
      // Hanya soal yang benar-benar dijawab; soal yang dilewati (null) boleh muncul lagi.
      for (const [id, choice] of Object.entries(JSON.parse(s.answersJson) || {})) {
        if (choice !== null && choice !== undefined && choice !== '') ids.add(id);
      }
    } catch {
      // answersJson rusak: abaikan sesi ini.
    }
  }
  return ids;
}

/** Sisa kuota soal AI hari ini (seluruh aplikasi, reset pukul 00:00 WIB / UTC+7). */
async function aiQuotaLeft(): Promise<number> {
  const limit = Math.max(0, Number(process.env.AI_DAILY_LIMIT ?? 100) || 0);
  if (limit === 0) return 0;
  const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
  const wibNow = new Date(Date.now() + WIB_OFFSET_MS);
  const startWibUtcMs = Date.UTC(wibNow.getUTCFullYear(), wibNow.getUTCMonth(), wibNow.getUTCDate()) - WIB_OFFSET_MS;
  const start = new Date(startWibUtcMs);
  const used = await prisma.questionBank.count({
    where: { source: { startsWith: AI_SOURCE_PREFIX }, createdAt: { gte: start } }
  });
  return Math.max(0, limit - used);
}

export interface PublicPracticeQuestion {
  id: string;
  subtest: string;
  topic?: string;
  question: string;
  options: string[];
}

export interface DrawResult {
  subtest: string;
  questions: PublicPracticeQuestion[];
  /** Asal soal: belum pernah dikerjakan, baru dibuat AI, atau diulang. */
  fresh: number;
  generated: number;
  repeated: number;
}

export async function drawPracticeQuestions(params: {
  profileId: string;
  category: string;
  subtest: string;
  count: number;
}): Promise<DrawResult | null> {
  const category = bankCategories(params.category)[0];
  const count = Math.min(MAX_COUNT, Math.max(1, Math.floor(params.count) || 5));
  const subtest = await resolveSubtest(category, params.subtest);
  if (!subtest) return null;

  const pool = (
    await prisma.questionBank.findMany({
      where: { category: { in: bankCategories(category) }, subtest },
      select: { id: true, question: true, optionsJson: true }
    })
  ).filter((q) => soalLayak(q.question, q.optionsJson));
  const done = await answeredIds(params.profileId);
  const freshPool = shuffle(pool.filter((q) => !done.has(q.id)).map((q) => q.id));
  const chosen = freshPool.slice(0, count);
  const fresh = chosen.length;

  let generated = 0;
  if (chosen.length < count) {
    const want = Math.min(count - chosen.length, await aiQuotaLeft());
    const newIds = await generateFreshQuestions(category, subtest, want);
    chosen.push(...newIds);
    generated = newIds.length;
  }

  let repeated = 0;
  if (chosen.length < count) {
    const old = shuffle(pool.map((q) => q.id).filter((id) => !chosen.includes(id))).slice(0, count - chosen.length);
    chosen.push(...old);
    repeated = old.length;
  }

  const rows = await prisma.questionBank.findMany({ where: { id: { in: chosen } } });
  const byId = new Map(rows.map((r) => [r.id, r]));
  const questions = chosen
    .map((id) => byId.get(id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q))
    .map((q) => ({
      id: q.id,
      subtest: q.subtest,
      ...(q.topic ? { topic: q.topic } : {}),
      question: q.question,
      options: typeof q.optionsJson === 'string' ? JSON.parse(q.optionsJson) : q.optionsJson
    }));
  return { subtest, questions, fresh, generated, repeated };
}
