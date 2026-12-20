// Daftar mapel Kurikulum Merdeka untuk isian rapor mandiri (akun publik Siap
// SNBP, API_CONTRACT 19.5). Dipakai kedua mode: hanya saran nama mapel, siswa
// tetap boleh mengetik mapel lain (mis. mapel SMK atau muatan lokal sekolahnya).
// Nama ditulis sama dengan mapel pendukung prodi di src/data/jurusan.ts supaya
// rasionalisasi bisa mengenali mapel pendukung.

/** Kelas X (semester 1–2): semua mapel umum, termasuk IPA dan IPS. */
export const MAPEL_KELAS_X = [
  "Pendidikan Agama dan Budi Pekerti",
  "Pendidikan Pancasila",
  "Bahasa Indonesia",
  "Matematika",
  "Bahasa Inggris",
  "Sejarah",
  "PJOK",
  "Seni Budaya",
  "Fisika",
  "Kimia",
  "Biologi",
  "Sosiologi",
  "Ekonomi",
  "Geografi",
  "Informatika",
  "Muatan Lokal",
];

/** Kelas XI–XII (semester 3–5): mapel wajib; mapel pilihan ditambah sendiri. */
export const MAPEL_WAJIB_XI_XII = [
  "Pendidikan Agama dan Budi Pekerti",
  "Pendidikan Pancasila",
  "Bahasa Indonesia",
  "Matematika",
  "Bahasa Inggris",
  "Sejarah",
  "PJOK",
  "Seni Budaya",
  "Muatan Lokal",
];

/** Mapel pilihan kelas XI–XII yang umum ditawarkan sekolah. */
export const MAPEL_PILIHAN = [
  "Matematika Tingkat Lanjut",
  "Fisika",
  "Kimia",
  "Biologi",
  "Informatika",
  "Sosiologi",
  "Ekonomi",
  "Geografi",
  "Antropologi",
  "Bahasa Indonesia Tingkat Lanjut",
  "Bahasa Inggris Tingkat Lanjut",
  "Sejarah Tingkat Lanjut",
];

/**
 * Mapel awal di isian rapor: cukup tiga mapel inti yang ada di semua semester.
 * Mapel lain ditambah sendiri lewat "Tambah mapel" (saran nama dari SARAN_MAPEL),
 * atau terisi otomatis dari scan foto rapor.
 */
export const MAPEL_AWAL = ["Bahasa Indonesia", "Matematika", "Bahasa Inggris"];

/** Mapel awal yang disarankan untuk semester tertentu (sama untuk semester 1 sampai 5). */
export function defaultMapel(): string[] {
  return MAPEL_AWAL;
}

/** Semua saran nama mapel (tanpa duplikat), untuk isian nama mapel. */
export const SARAN_MAPEL = [...new Set([...MAPEL_KELAS_X, ...MAPEL_WAJIB_XI_XII, ...MAPEL_PILIHAN])];
