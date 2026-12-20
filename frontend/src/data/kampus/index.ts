/**
 * Data kampus dan prodi (PTN, PTS, kedinasan, luar negeri) dari spreadsheet tim "Data Univ Orbidu", dibuat oleh
 * `node scripts/import-kampus.mjs` (jangan diedit tangan; jalankan ulang skripnya).
 *
 * Sementara, dipakai juga di mode backend sampai endpoint kampus dan prodi
 * (`GET /ptn/universities`, `GET /ptn/majors` berisi data tim, API_CONTRACT
 * bagian 20) siap. File dimuat terpisah hanya saat halaman yang memerlukannya
 * dibuka, supaya beranda tetap ringan.
 */

export interface PtnRow {
  id: string;
  nama: string;
  jenis: string;
  bentuk: string;
  provinsi: string;
  akreditasi: string;
  website: string | null;
}

/** [id, idKampus, nama, jenjang, dayaTampungSnbp2026, portofolio | ""] */
export type ProdiRow = [string, string, string, string, number, string];

/** PTS, sekolah kedinasan, dan kampus luar negeri. */
export interface KampusLainRow {
  id: string;
  nama: string;
  jenis: "PTS" | "Kedinasan" | "Luar Negeri";
  bentuk: string;
  provinsi: string | null;
  kota?: string | null;
  negara: string | null;
  akreditasi: string | null;
  website: string | null;
  peringkat: number | null;
  instansi: string | null;
}

/** [id, idKampus, nama, jenjang | "", bidang | "", prospek karier atau nama Inggris | ""] */
export type ProdiLainRow = [string, string, string, string, string, string];

export async function loadKampusData(): Promise<{ ptn: PtnRow[]; prodi: ProdiRow[] }> {
  const [ptn, prodi] = await Promise.all([import("./ptn.json"), import("./prodi.json")]);
  return { ptn: ptn.default as PtnRow[], prodi: prodi.default as unknown as ProdiRow[] };
}

/** Dimuat terpisah: hanya halaman Eksplor Kampus yang memerlukannya. */
export async function loadKampusLain(): Promise<{ kampus: KampusLainRow[]; prodi: ProdiLainRow[] }> {
  const [kampus, prodi] = await Promise.all([import("./lainnya.json"), import("./prodi-lainnya.json")]);
  return { kampus: kampus.default as KampusLainRow[], prodi: prodi.default as unknown as ProdiLainRow[] };
}
