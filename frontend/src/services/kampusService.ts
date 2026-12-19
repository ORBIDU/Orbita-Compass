import type { JenisKampus, JenisPtn, Kampus, KampusStats, Prodi, ProdiDiKampus, ProdiGroup } from "@/types/kampus";
import { loadKampusData, loadKampusLain } from "@/data/kampus";
import { JURUSAN_PRODI } from "@/data/kampus/jurusanProdi";
import { JURUSAN_CATALOG } from "@/data/jurusan";

// Data kampus dan daya tampung SNBP 2026 dari spreadsheet tim (src/data/kampus/),
// dipakai di mode dummy maupun backend sampai endpoint kampus siap.
// Kebutuhannya dicatat di docs/API_CONTRACT.md bagian 20.

const normalize = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").trim();

const slugify = (text: string) =>
  normalize(text)
    .replace(/["']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Nama prodi tanpa keterangan lokasi kampus, supaya "Informatika (Kampus
 * Kabupaten Kebumen)" dan "Gizi Kampus Bondowoso" ikut kelompok "Informatika" dan "Gizi".
 */
export function namaDasar(nama: string): string {
  return nama
    .replace(/\(.*?\)/g, " ")
    .replace(/^PSDKU\s+/i, "")
    .replace(/\s(PSDKU|Kampus|Kab\.?|Kota|K\.)(\s.*)?$/i, "")
    .replace(/\s+/g, " ")
    .replace(/[\s,]+$/, "")
    .trim();
}

interface Index {
  kampus: Kampus[];
  kampusById: Map<string, Kampus>;
  prodi: Prodi[];
  groups: ProdiGroup[];
  groupByKunci: Map<string, ProdiGroup>;
  kursi: number;
}

let indexPromise: Promise<Index> | null = null;

/** Muat dan susun data sekali saja, lalu dipakai ulang semua fungsi di bawah. */
function getIndex(): Promise<Index> {
  indexPromise ??= loadKampusData().then(({ ptn, prodi: rows }) => {
    const prodi: Prodi[] = rows.map(([id, kampusId, nama, jenjang, dayaTampung, portofolio]) => ({
      id,
      kampusId,
      nama,
      kunci: `${slugify(namaDasar(nama))}-${jenjang.toLowerCase()}`,
      jenjang,
      dayaTampung,
      portofolio: portofolio || null,
    }));

    const perKampus = new Map<string, { jumlah: number; kursi: number }>();
    for (const p of prodi) {
      const agg = perKampus.get(p.kampusId) ?? { jumlah: 0, kursi: 0 };
      agg.jumlah += 1;
      agg.kursi += p.dayaTampung;
      perKampus.set(p.kampusId, agg);
    }

    const kampus: Kampus[] = ptn.map((row) => ({
      ...row,
      jenis: row.jenis as JenisPtn,
      negara: null,
      peringkat: null,
      instansi: null,
      slug: slugify(row.nama),
      jumlahProdi: perKampus.get(row.id)?.jumlah ?? 0,
      totalKursi: perKampus.get(row.id)?.kursi ?? 0,
    }));
    const kampusById = new Map(kampus.map((k) => [k.id, k]));

    // Kelompok prodi sejenis: nama tampilannya diambil dari penulisan yang paling sering muncul.
    const draft = new Map<string, { nama: Map<string, number>; jenjang: string; kampus: Set<string>; kursi: number }>();
    for (const p of prodi) {
      const g = draft.get(p.kunci) ?? { nama: new Map(), jenjang: p.jenjang, kampus: new Set(), kursi: 0 };
      const dasar = namaDasar(p.nama);
      g.nama.set(dasar, (g.nama.get(dasar) ?? 0) + 1);
      g.kampus.add(p.kampusId);
      g.kursi += p.dayaTampung;
      draft.set(p.kunci, g);
    }
    const groups: ProdiGroup[] = [...draft].map(([kunci, g]) => ({
      kunci,
      nama: [...g.nama].sort((a, b) => b[1] - a[1])[0][0],
      jenjang: g.jenjang,
      jumlahKampus: g.kampus.size,
      totalKursi: g.kursi,
    }));

    return {
      kampus,
      kampusById,
      prodi,
      groups,
      groupByKunci: new Map(groups.map((g) => [g.kunci, g])),
      kursi: prodi.reduce((sum, p) => sum + (p.dayaTampung ?? 0), 0),
    };
  });
  return indexPromise;
}

interface Semua {
  kampus: Kampus[];
  prodi: Prodi[];
  stats: KampusStats;
}

let semuaPromise: Promise<Semua> | null = null;

/** PTN ditambah PTS, kedinasan, dan luar negeri (dimuat hanya saat diperlukan). */
function getSemua(): Promise<Semua> {
  semuaPromise ??= Promise.all([getIndex(), loadKampusLain()]).then(([ptn, lain]) => {
    const prodiLain: Prodi[] = lain.prodi.map(([id, kampusId, nama, jenjang, bidang, keterangan]) => ({
      id,
      kampusId,
      nama,
      kunci: `${slugify(namaDasar(nama))}-${(jenjang || "ln").toLowerCase()}`,
      jenjang,
      dayaTampung: null,
      portofolio: null,
      bidang: bidang || null,
      keterangan: keterangan || null,
    }));
    const jumlah = new Map<string, number>();
    for (const p of prodiLain) jumlah.set(p.kampusId, (jumlah.get(p.kampusId) ?? 0) + 1);
    const pakai = new Set(ptn.kampus.map((k) => k.slug));
    const kampusLain: Kampus[] = lain.kampus.map((row) => {
      // Nama sama di jenis berbeda (jarang) → slug diberi akhiran id.
      let slug = slugify(row.nama);
      if (pakai.has(slug)) slug = `${slug}-${row.id.toLowerCase()}`;
      pakai.add(slug);
      return { ...row, slug, jumlahProdi: jumlah.get(row.id) ?? 0, totalKursi: null };
    });
    const kampus = [...ptn.kampus, ...kampusLain];
    const prodi = [...ptn.prodi, ...prodiLain];
    return {
      kampus,
      prodi,
      stats: {
        kampus: kampus.length,
        prodi: prodi.length,
        kursi: ptn.kursi,
        provinsi: new Set(kampus.flatMap((k) => (k.provinsi ? [k.provinsi] : []))).size,
        negara: new Set(kampus.flatMap((k) => (k.negara ? [k.negara] : []))).size,
      },
    };
  });
  return semuaPromise;
}

/** Ringkasan angka untuk hero (semua kampus, prodi, provinsi, negara, kursi SNBP PTN). */
export async function getKampusStats(): Promise<KampusStats> {
  return (await getSemua()).stats;
}

export const JENIS_PTN: JenisPtn[] = ["PTN Akademik", "PTN Vokasi", "PTKIN"];
export const JENIS_KAMPUS: JenisKampus[] = [...JENIS_PTN, "PTS", "Kedinasan", "Luar Negeri"];
export const isPtn = (jenis: JenisKampus): jenis is JenisPtn => (JENIS_PTN as string[]).includes(jenis);

export interface KampusQuery {
  search?: string;
  jenis?: JenisKampus | null;
  /** Provinsi (dalam negeri) atau negara (luar negeri). */
  lokasi?: string | null;
}

/** Lokasi untuk ditampilkan: provinsi, atau negara untuk kampus luar negeri. */
export const lokasiKampus = (k: Kampus) => k.provinsi ?? k.negara ?? "";

/** Daftar kampus untuk /kampus: luar negeri urut peringkat dunia, selain itu urut nama. */
export async function getKampusList({ search = "", jenis = null, lokasi = null }: KampusQuery = {}): Promise<Kampus[]> {
  const { kampus } = await getSemua();
  const q = normalize(search);
  return kampus
    .filter(
      (k) =>
        (!jenis || k.jenis === jenis) &&
        (!lokasi || lokasiKampus(k) === lokasi) &&
        (!q || normalize(`${k.nama} ${lokasiKampus(k)} ${k.kota ?? ""} ${k.instansi ?? ""}`).includes(q)),
    )
    .sort((a, b) => {
      // Urut jenis (PTN → PTS → kedinasan → luar negeri), lalu nama; luar negeri urut peringkat.
      const urutJenis = JENIS_KAMPUS.indexOf(a.jenis) - JENIS_KAMPUS.indexOf(b.jenis);
      if (!jenis && urutJenis) return urutJenis;
      if (a.jenis === "Luar Negeri") return (a.peringkat ?? 9999) - (b.peringkat ?? 9999);
      return a.nama.localeCompare(b.nama, "id");
    });
}

/** Pilihan filter lokasi: provinsi untuk kampus dalam negeri, negara untuk luar negeri. */
export async function getLokasiList(jenis: JenisKampus | null): Promise<string[]> {
  const { kampus } = await getSemua();
  const luar = jenis === "Luar Negeri";
  const daftar = kampus.filter((k) => (jenis ? k.jenis === jenis : !k.negara)).map((k) => (luar ? k.negara : k.provinsi));
  return [...new Set(daftar.filter((x): x is string => !!x))].sort((a, b) => a.localeCompare(b, "id"));
}

/** Detail satu kampus beserta prodinya (PTN urut daya tampung terbesar), atau null. */
export async function getKampusDetail(slug: string): Promise<{ kampus: Kampus; prodi: Prodi[] } | null> {
  const { kampus, prodi } = await getSemua();
  const found = kampus.find((k) => k.slug === slug);
  if (!found) return null;
  const milik = prodi.filter((p) => p.kampusId === found.id);
  return { kampus: found, prodi: milik.sort((a, b) => (b.dayaTampung ?? 0) - (a.dayaTampung ?? 0) || a.nama.localeCompare(b.nama, "id")) };
}

/** Beberapa kampus per jenis untuk tumpukan logo di kartu pilihan jenis. */
export async function getContohKampus(perJenis = 4, pilih: (k: Kampus) => boolean = () => true): Promise<Record<string, Kampus[]>> {
  const { kampus } = await getSemua();
  const out: Record<string, Kampus[]> = {};
  for (const k of kampus) {
    if (!pilih(k)) continue;
    const list = (out[k.jenis] ??= []);
    if (list.length < perJenis) list.push(k);
  }
  return out;
}

/** Kampus menurut daftar id, urutannya sama dengan daftar (id yang tidak ada dilewati). */
export async function getKampusByIds(ids: readonly string[]): Promise<Kampus[]> {
  const { kampus } = await getSemua();
  const byId = new Map(kampus.map((k) => [k.id, k]));
  return ids.flatMap((id) => byId.get(id) ?? []);
}

export interface ProdiGroupQuery {
  search?: string;
  jenjang?: string | null;
}

/** Kelompok prodi untuk "Cari lewat prodi", urut jumlah kampus terbanyak. */
export async function getProdiGroups({ search = "", jenjang = null }: ProdiGroupQuery = {}): Promise<ProdiGroup[]> {
  const { groups } = await getIndex();
  const q = normalize(search);
  return groups
    .filter((g) => (!jenjang || g.jenjang === jenjang) && (!q || normalize(g.nama).includes(q)))
    .sort((a, b) => b.jumlahKampus - a.jumlahKampus || b.totalKursi - a.totalKursi || a.nama.localeCompare(b.nama, "id"));
}

const urutKuota = (a: ProdiDiKampus, b: ProdiDiKampus) => (b.prodi.dayaTampung ?? 0) - (a.prodi.dayaTampung ?? 0) || a.kampus.nama.localeCompare(b.kampus.nama, "id");

/** Satu kelompok prodi beserta semua kampus yang membukanya, atau null. */
export async function getProdiGroup(kunci: string): Promise<{ group: ProdiGroup; items: ProdiDiKampus[] } | null> {
  const { prodi, kampusById, groupByKunci } = await getIndex();
  const group = groupByKunci.get(kunci);
  if (!group) return null;
  const items = prodi.filter((p) => p.kunci === kunci).map((p) => ({ prodi: p, kampus: kampusById.get(p.kampusId)! }));
  return { group, items: items.sort(urutKuota) };
}

/** Nama dasar prodi (huruf kecil) yang dihitung sebagai jurusan katalog ini. */
function aliasJurusan(slug: string): Set<string> {
  return new Set((JURUSAN_PRODI[slug] ?? []).map(normalize));
}

/**
 * Jenjang jurusan katalog ("S1 + Profesi" → "S1"), supaya jurusan S1 Informatika
 * tidak ikut menghitung D3 Teknik Informatika di politeknik. null → semua jenjang.
 */
function jenjangJurusan(slug: string): string | null {
  const degree = JURUSAN_CATALOG.find((j) => j.slug === slug)?.degree ?? "";
  return degree.match(/\b(S1|D4|D3)\b/)?.[1] ?? null;
}

const cocokJurusan = (slug: string, alias: Set<string>, p: Prodi) => {
  const jenjang = jenjangJurusan(slug);
  return alias.has(normalize(namaDasar(p.nama))) && (!jenjang || p.jenjang === jenjang);
};

/** PTN yang membuka jurusan katalog (lewat JURUSAN_PRODI), urut daya tampung terbesar. */
export async function getKampusForJurusan(slug: string): Promise<ProdiDiKampus[]> {
  const alias = aliasJurusan(slug);
  if (alias.size === 0) return [];
  const { prodi, kampusById } = await getIndex();
  return prodi
    .filter((p) => cocokJurusan(slug, alias, p))
    .map((p) => ({ prodi: p, kampus: kampusById.get(p.kampusId)! }))
    .sort(urutKuota);
}

export interface JurusanReach {
  kampus: number;
  kursi: number;
}

/** Jumlah PTN dan kursi SNBP 2026 untuk setiap jurusan katalog (label di kartu jurusan). */
export async function getJurusanReach(): Promise<Record<string, JurusanReach>> {
  const { prodi } = await getIndex();
  const slugByNama = new Map<string, string>();
  for (const [slug, names] of Object.entries(JURUSAN_PRODI)) for (const n of names) slugByNama.set(normalize(n), slug);
  const out: Record<string, { kampus: Set<string>; kursi: number }> = {};
  for (const p of prodi) {
    const slug = slugByNama.get(normalize(namaDasar(p.nama)));
    if (!slug) continue;
    const jenjang = jenjangJurusan(slug);
    if (jenjang && p.jenjang !== jenjang) continue;
    out[slug] ??= { kampus: new Set(), kursi: 0 };
    out[slug].kampus.add(p.kampusId);
    out[slug].kursi += p.dayaTampung;
  }
  return Object.fromEntries(Object.entries(out).map(([slug, r]) => [slug, { kampus: r.kampus.size, kursi: r.kursi }]));
}
