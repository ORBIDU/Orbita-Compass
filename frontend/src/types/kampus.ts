// Data kampus dan prodi dari spreadsheet tim "Data Univ Orbidu" (src/data/kampus/).

/** Jenis PTN di data tim (punya daya tampung SNBP). */
export type JenisPtn = "PTN Akademik" | "PTN Vokasi" | "PTKIN";
/** Semua jenis kampus di Eksplor Kampus. */
export type JenisKampus = JenisPtn | "PTS" | "Kedinasan" | "Luar Negeri";

export interface Kampus {
  /** ID buatan tim, mis. "U15". */
  id: string;
  /** Untuk URL /kampus/:slug, mis. "universitas-sriwijaya". */
  slug: string;
  nama: string;
  jenis: JenisKampus;
  /** Universitas, Institut, Politeknik, Sekolah Tinggi, atau Akademi. */
  bentuk: string;
  /** Provinsi kampus dalam negeri; null untuk luar negeri. */
  provinsi: string | null;
  /** Kota (sekolah kedinasan), kalau ada. */
  kota?: string | null;
  /** Negara kampus luar negeri; null untuk dalam negeri. */
  negara: string | null;
  /** Ditampilkan apa adanya dari sumber (Unggul, Baik Sekali, A, B, Terakreditasi, ...), atau null. */
  akreditasi: string | null;
  /** Situs resmi/PMB, atau null kalau tidak ada. */
  website: string | null;
  /** Peringkat dunia (kampus luar negeri), atau null. */
  peringkat: number | null;
  /** Instansi pembina (sekolah kedinasan), atau null. */
  instansi: string | null;
  jumlahProdi: number;
  /** Jumlah daya tampung SNBP 2026 semua prodinya; null untuk kampus non-PTN. */
  totalKursi: number | null;
}

export interface Prodi {
  /** ID buatan tim, mis. "U15001". */
  id: string;
  kampusId: string;
  /** Nama seperti di kampus, mis. "Informatika (Kampus Kabupaten Kebumen)". */
  nama: string;
  /** Kunci kelompok prodi sejenis untuk /jurusan/prodi/:kunci, mis. "informatika-s1". */
  kunci: string;
  /** S1, D3, D4, S2, S3, atau "" kalau tidak ada di data (luar negeri). */
  jenjang: string;
  /** Daya tampung SNBP 2026; null untuk kampus non-PTN. */
  dayaTampung: number | null;
  /** Jenis portofolio yang diminta (mis. "Olahraga"), atau null. */
  portofolio: string | null;
  /** Bidang studi (kampus luar negeri), atau null. */
  bidang?: string | null;
  /** Prospek karier (kedinasan) atau nama asli berbahasa Inggris (luar negeri), atau null. */
  keterangan?: string | null;
}

/** Prodi sejenis di semua kampus, mis. "Informatika (S1)" di 37 PTN. */
export interface ProdiGroup {
  kunci: string;
  /** Nama tanpa keterangan lokasi kampus. */
  nama: string;
  jenjang: string;
  jumlahKampus: number;
  totalKursi: number;
}

/** Satu baris "kampus yang membuka prodi ini". */
export interface ProdiDiKampus {
  prodi: Prodi;
  kampus: Kampus;
}

export interface KampusStats {
  /** Semua kampus terdata (PTN, PTS, kedinasan, luar negeri). */
  kampus: number;
  prodi: number;
  /** Daya tampung SNBP 2026 semua PTN. */
  kursi: number;
  provinsi: number;
  negara: number;
}
