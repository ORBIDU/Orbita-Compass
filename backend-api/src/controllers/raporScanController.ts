import { Response } from 'express';
import axios from 'axios';
import { AuthRequest } from '../middleware/auth';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_SUBJECTS = 30;
const BASE64_PATTERN = /^[A-Za-z0-9+/=\s]+$/;

// Nama baku mapel sesuai frontend/src/data/mapel.ts (API_CONTRACT §21).
const CANONICAL_SUBJECTS = [
  'Pendidikan Agama dan Budi Pekerti',
  'Pendidikan Pancasila',
  'Bahasa Indonesia',
  'Matematika',
  'Bahasa Inggris',
  'Sejarah',
  'PJOK',
  'Seni Budaya',
  'Fisika',
  'Kimia',
  'Biologi',
  'Sosiologi',
  'Ekonomi',
  'Geografi',
  'Informatika',
  'Muatan Lokal',
  'Matematika Tingkat Lanjut',
  'Antropologi',
  'Bahasa Indonesia Tingkat Lanjut',
  'Bahasa Inggris Tingkat Lanjut',
  'Sejarah Tingkat Lanjut',
];

const SUBJECT_ALIASES: Record<string, string> = {
  'pai': 'Pendidikan Agama dan Budi Pekerti',
  'pai dan budi pekerti': 'Pendidikan Agama dan Budi Pekerti',
  'pendidikan agama islam': 'Pendidikan Agama dan Budi Pekerti',
  'pendidikan agama islam dan budi pekerti': 'Pendidikan Agama dan Budi Pekerti',
  'agama': 'Pendidikan Agama dan Budi Pekerti',
  'pkn': 'Pendidikan Pancasila',
  'ppkn': 'Pendidikan Pancasila',
  'pendidikan kewarganegaraan': 'Pendidikan Pancasila',
  'pendidikan pancasila dan kewarganegaraan': 'Pendidikan Pancasila',
  'b. indonesia': 'Bahasa Indonesia',
  'bhs indonesia': 'Bahasa Indonesia',
  'bhs. indonesia': 'Bahasa Indonesia',
  'bahasa indonesia wajib': 'Bahasa Indonesia',
  'bahasa indonesia umum': 'Bahasa Indonesia',
  'bahasa indonesia peminatan': 'Bahasa Indonesia Tingkat Lanjut',
  'bahasa dan sastra indonesia': 'Bahasa Indonesia Tingkat Lanjut',
  'b. inggris': 'Bahasa Inggris',
  'bhs inggris': 'Bahasa Inggris',
  'bhs. inggris': 'Bahasa Inggris',
  'bahasa inggris wajib': 'Bahasa Inggris',
  'bahasa inggris umum': 'Bahasa Inggris',
  'bahasa inggris peminatan': 'Bahasa Inggris Tingkat Lanjut',
  'bahasa dan sastra inggris': 'Bahasa Inggris Tingkat Lanjut',
  'matematika wajib': 'Matematika',
  'matematika umum': 'Matematika',
  'mtk': 'Matematika',
  'mtk wajib': 'Matematika',
  'matematika peminatan': 'Matematika Tingkat Lanjut',
  'matematika lanjut': 'Matematika Tingkat Lanjut',
  'mtk lanjut': 'Matematika Tingkat Lanjut',
  'mtk peminatan': 'Matematika Tingkat Lanjut',
  'sejarah indonesia': 'Sejarah',
  'sejarah wajib': 'Sejarah',
  'sejarah peminatan': 'Sejarah Tingkat Lanjut',
  'penjas': 'PJOK',
  'penjasorkes': 'PJOK',
  'pendidikan jasmani': 'PJOK',
  'pendidikan jasmani olahraga dan kesehatan': 'PJOK',
  'pendidikan jasmani, olahraga, dan kesehatan': 'PJOK',
  'sbk': 'Seni Budaya',
  'sbdp': 'Seni Budaya',
  'seni dan budaya': 'Seni Budaya',
  'seni budaya dan keterampilan': 'Seni Budaya',
  'seni budaya dan prakarya': 'Seni Budaya',
  'tik': 'Informatika',
  'mulok': 'Muatan Lokal',
};

const CANONICAL_BY_LOWER = new Map(CANONICAL_SUBJECTS.map((name) => [name.toLowerCase(), name]));

function canonicalizeSubject(raw: string): string {
  const cleaned = raw.replace(/\s+/g, ' ').trim().slice(0, 80);
  if (!cleaned) return '';
  const lower = cleaned.toLowerCase();
  return CANONICAL_BY_LOWER.get(lower) || SUBJECT_ALIASES[lower] || cleaned;
}

// Kuota scan harian per akun siswa (in-memory, best-effort untuk serverless).
const scanQuotaMap = new Map<string, { day: string; count: number }>();

function wibDateKey(now = new Date()): string {
  const wib = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  return wib.toISOString().slice(0, 10);
}

function consumeDailyScanQuota(userId: string): { allowed: boolean; limit: number } {
  const parsed = Number(process.env.RAPOR_SCAN_DAILY_LIMIT);
  const limit = Number.isInteger(parsed) && parsed > 0 ? parsed : 15;
  const day = wibDateKey();
  const current = scanQuotaMap.get(userId);

  if (scanQuotaMap.size > 5_000) {
    for (const [key, entry] of scanQuotaMap) {
      if (entry.day !== day) scanQuotaMap.delete(key);
    }
  }

  if (!current || current.day !== day) {
    scanQuotaMap.set(userId, { day, count: 1 });
    return { allowed: true, limit };
  }
  if (current.count >= limit) {
    return { allowed: false, limit };
  }
  current.count += 1;
  return { allowed: true, limit };
}

function buildScanPrompt(semester: number): string {
  return `Kamu membaca foto halaman nilai rapor sekolah Indonesia (semester ${semester}).
Ekstrak daftar mata pelajaran dan **nilai pengetahuan** saja (atau kolom "Nilai Akhir" untuk rapor Kurikulum Merdeka yang hanya punya satu kolom nilai).
Aturan ketat:
1. ABAIKAN kolom keterampilan, predikat, deskripsi, sikap, serta data pribadi siswa (nama, NISN, sekolah, tanda tangan). Jangan sebutkan nama/NISN/sekolah di hasil.
2. Normalisasi nama mapel ke nama baku berikut bila cocok:
${CANONICAL_SUBJECTS.map((s) => `- ${s}`).join('\n')}
Jika mapel tidak ada di daftar (misal mapel SMK atau muatan lokal khusus), biarkan nama aslinya singkat dan rapi.
3. "score" harus berupa angka 0–100 (pakai titik untuk desimal bila perlu).
4. "yakin": true jika angka terbaca jelas, false jika buram, terpotong, miring, atau meragukan. Jangan menebak angka tanpa menandai yakin: false.
5. Jika gambar bukan rapor atau tidak ada nilai angka yang terbaca, kembalikan subjects kosong [] dan isi catatan singkat berbahasa Indonesia.

Kembalikan JSON valid murni tanpa markdown dengan bentuk persis:
{
  "subjects": [
    { "subject": "Matematika", "score": 87, "yakin": true }
  ],
  "catatan": null
}`;
}

interface ScanSubjectRow {
  subject: string;
  score: number;
  yakin: boolean;
}

function sanitizeScanResponse(rawText: string): { subjects: ScanSubjectRow[]; catatan: string | null } {
  let parsed: any = null;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    const match = rawText.match(/\{[\s\S]*\}/);
    if (match) parsed = JSON.parse(match[0]);
  }

  if (!parsed || typeof parsed !== 'object') {
    return { subjects: [], catatan: 'Hasil pembacaan foto tidak valid. Coba foto ulang dengan pencahayaan lebih terang.' };
  }

  const rawSubjects = Array.isArray(parsed.subjects) ? parsed.subjects : [];
  const bySubject = new Map<string, ScanSubjectRow>();

  for (const item of rawSubjects) {
    if (!item || typeof item !== 'object') continue;
    const subject = canonicalizeSubject(String(item.subject ?? ''));
    const rawScore = typeof item.score === 'string' ? Number(item.score.replace(',', '.')) : Number(item.score);
    if (!subject || !Number.isFinite(rawScore) || rawScore < 0 || rawScore > 100) continue;

    const score = Math.round(rawScore * 10) / 10;
    const yakin = item.yakin === true;
    const key = subject.toLowerCase();
    const prev = bySubject.get(key);
    if (!prev || (!prev.yakin && yakin)) {
      bySubject.set(key, { subject, score, yakin });
    }
    if (bySubject.size >= MAX_SUBJECTS) break;
  }

  const catatan =
    typeof parsed.catatan === 'string' && parsed.catatan.trim()
      ? parsed.catatan.replace(/\s+/g, ' ').trim().slice(0, 240)
      : null;

  return {
    subjects: Array.from(bySubject.values()),
    catatan,
  };
}

/**
 * POST /api/v1/rapor/scan (API_CONTRACT §21)
 * Membaca nilai pengetahuan dari foto rapor 1 semester memakai Gemini Vision.
 * Privasi: gambar tidak pernah disimpan ke database maupun dicatat di log.
 */
export const scanRapor = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    }

    const semester = Number(req.body?.semester);
    if (!Number.isInteger(semester) || semester < 1 || semester > 6) {
      return res.status(400).json({ error: 'Semester harus bilangan bulat 1 sampai 6.', code: 'INVALID_SEMESTER' });
    }

    const mimeType = String(req.body?.mimeType ?? '').trim().toLowerCase();
    if (!ALLOWED_MIME_TYPES.has(mimeType)) {
      return res.status(400).json({ error: 'Format foto harus JPEG, PNG, atau WebP.', code: 'INVALID_MIME_TYPE' });
    }

    const rawBase64 = typeof req.body?.imageBase64 === 'string' ? req.body.imageBase64.trim() : '';
    const cleanBase64 = rawBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '').replace(/\s+/g, '');
    if (!cleanBase64 || !BASE64_PATTERN.test(cleanBase64)) {
      return res.status(400).json({ error: 'Data foto tidak valid.', code: 'INVALID_IMAGE' });
    }

    const estimatedBytes = Math.floor((cleanBase64.length * 3) / 4);
    if (estimatedBytes > MAX_IMAGE_BYTES) {
      return res.status(413).json({ error: 'Ukuran foto maksimal 5 MB.', code: 'IMAGE_TOO_LARGE' });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return res.status(503).json({
        error: 'Fitur scan foto rapor belum aktif di server.',
        code: 'SCAN_NOT_CONFIGURED',
      });
    }

    const quota = consumeDailyScanQuota(req.user.id);
    if (!quota.allowed) {
      return res.status(429).json({
        error: `Kuota scan foto rapor hari ini sudah habis (maksimal ${quota.limit} kali per hari). Coba lagi besok atau isi manual.`,
        code: 'RATE_LIMITED',
      });
    }

    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        contents: [
          {
            parts: [
              { text: buildScanPrompt(semester) },
              {
                inline_data: {
                  mime_type: mimeType,
                  data: cleanBase64,
                },
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.1,
        },
      },
      {
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        timeout: 25000,
      }
    );

    const rawText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const result = sanitizeScanResponse(rawText);
    return res.status(200).json(result);
  } catch (error: any) {
    const status = error?.response?.status;
    const upstreamMsg = String(error?.response?.data?.error?.message || '').toLowerCase();
    const isKeyError =
      status === 401 ||
      status === 403 ||
      upstreamMsg.includes('api key') ||
      upstreamMsg.includes('api_key');

    console.error('scanRapor error:', isKeyError ? 'INVALID_API_KEY' : status || error?.code || 'unknown');
    if (isKeyError) {
      return res.status(503).json({
        error: 'Layanan scan foto rapor sedang tidak tersedia. Isi nilai secara manual atau coba lagi nanti.',
        code: 'SCAN_UNAVAILABLE',
      });
    }
    if (status === 429) {
      return res.status(429).json({
        error: 'Layanan pembaca foto sedang sibuk. Coba lagi sebentar lagi.',
        code: 'UPSTREAM_RATE_LIMITED',
      });
    }
    if (status === 400) {
      return res.status(422).json({
        error: 'Foto tidak dapat dibaca. Pastikan foto jelas, tidak rusak, dan menampilkan tabel nilai rapor.',
        code: 'UNREADABLE_IMAGE',
      });
    }
    return res.status(502).json({
      error: 'Belum bisa membaca foto rapor saat ini. Coba lagi sebentar lagi.',
      code: 'SCAN_FAILED',
    });
  }
};
