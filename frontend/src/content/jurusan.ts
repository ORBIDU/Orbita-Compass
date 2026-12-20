import { BRAND } from "@/config/brand";
import type { FitLabel, JalurKey } from "@/types/jurusan";

// Teks halaman /jurusan dan /jurusan/:slug. Komponen hanya menampilkan isi file ini.

/** Keterangan foto Wikimedia Commons. */
export const FOTO_KREDIT = (pembuat: string, lisensi: string) => `Foto: ${pembuat || "Wikimedia Commons"} · ${lisensi}`;

export const JURUSAN_LIST = {
  // Teks hero ada di content/kampus.ts (EKSPLOR_HERO), dipakai bersama /kampus.
  title: "Eksplor Jurusan",
  subtitle: "Temukan jurusan yang sesuai dengan minat, potensi, dan tujuan kariermu.",
  compassText: "Cari tahu jurusan yang cocok berdasarkan profil diri saya",
  compassCta: `Coba ${BRAND.compassName}`,
  /** Akun daftar mandiri belum punya Compass: diajak ke Rasionalisasi SNBP. */
  snbpText: "Cek peluangmu lolos SNBP di jurusan impian dari nilai rapor",
  snbpCta: "Cek Peluang SNBP",
  listBody: "Jelajahi berbagai jurusan berdasarkan bidang ilmu untuk menemukan jurusan yang paling menarik bagimu.",
  resultCount: (n: number) => `${n} jurusan`,
  loading: "Memuat daftar jurusan...",
  emptyTitle: "Jurusan tidak ditemukan",
  emptyBody: "Coba kata kunci lain atau pilih bidang yang berbeda.",
  resetFilter: "Tampilkan semua jurusan",
  fitHint: `Label kecocokan berasal dari hasil ${BRAND.compassName}-mu.`,
};

export const JURUSAN_DETAIL = {
  breadcrumbHome: "Beranda",
  breadcrumbList: "Jurusan",
  back: "Kembali ke daftar jurusan",
  photoPlaceholder: (name: string) => `[Foto jurusan ${name}]`,
  about: "Tentang Jurusan",
  topics: "Apa yang dipelajari",
  careers: "Prospek karier",
  subjects: "Mapel pendukung di SMA",
  jalur: "Jalur masuk",
  similar: "Jurusan lain yang mirip",
  empty: {
    topics: "Daftar mata kuliah untuk jurusan ini belum tersedia.",
    careers: "Informasi prospek karier untuk jurusan ini belum tersedia.",
    subjects: "Informasi mapel pendukung belum tersedia.",
  },
  cta: {
    accent: "Cocok nggak sih buatku?",
    /** Akun daftar mandiri (belum ada Gambaran Minat Bakat dan Compass). */
    publicBody: (name: string) =>
      `Mau tahu peluangmu masuk ${name} lewat SNBP? Masukkan nilai rapor dan prestasimu, lalu lihat posisimu.`,
    publicButton: "Cek Peluang SNBP",
    baruBody: (name: string) =>
      `Isi Gambaran Minat Bakat dulu, lalu lihat apakah ${name} termasuk pilihan yang selaras dengan profilmu.`,
    baruButton: "Isi Gambaran Minat Bakat",
    fitBody: (name: string, label: FitLabel) =>
      `Menurut ${BRAND.compassName}, ${name} ${label.toLowerCase()} dengan profilmu.`,
    noFitBody: (name: string) =>
      `${name} belum termasuk rekomendasi ${BRAND.compassName}-mu. Lihat pilihan yang paling selaras dengan profilmu.`,
    compassButton: `Buka ${BRAND.compassName}`,
  },
  notFoundTitle: "Jurusan tidak ditemukan",
  notFoundBody: "Jurusan yang kamu cari tidak ada atau alamatnya sudah berubah.",
};

/** Penjelasan singkat tiap jalur masuk (kolom samping halaman detail). */
export const JALUR_INFO: Record<JalurKey, string> = {
  SNBP: "Berdasarkan nilai rapor dan prestasi, untuk siswa eligible.",
  SNBT: "Berdasarkan hasil tes UTBK.",
  Mandiri: "Seleksi yang diadakan masing-masing kampus.",
  Kedinasan: "Seleksi sekolah kedinasan, diawali SKD lalu tes lanjutan.",
};

