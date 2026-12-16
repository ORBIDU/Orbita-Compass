// Teks portal akun publik Siap SNBP (SPEK bagian 12): Dashboard ringan dan
// halaman Prestasi. Akun sekolah memakai content/dashboard.ts.
// Nama brand diambil dari config/brand.ts.

import { BRAND } from "@/config/brand";

/** Langkah berikutnya di hero Dashboard, dipilih dari data yang benar-benar ada. */
export const PUBLIC_HERO = {
  needRapor: {
    body: "Mulai dari nilai rapor. Isi nilai semester 1 sampai 5 supaya peluang SNBP-mu bisa dihitung.",
    cta: "Isi nilai rapor",
  },
  needChoice: {
    body: "Nilai rapormu sudah ada. Sekarang pilih prodi tujuanmu, lalu hitung peluangnya.",
    cta: "Pilih prodi",
  },
  needResult: {
    body: "Datamu sudah cukup. Yuk hitung peluang SNBP-mu sekarang.",
    cta: "Hitung peluangku",
  },
  needSemesters: (missing: string) => ({
    body: `Hasil terakhirmu belum memakai nilai ${missing}. Lengkapi rapornya, lalu hitung ulang supaya lebih tepat.`,
    cta: "Lengkapi rapor",
  }),
  done: {
    body: "Hasil rasionalisasimu sudah ada. Cek lagi strateginya, atau hitung ulang kalau ada nilai atau prestasi baru.",
    cta: "Buka Siap SNBP",
  },
};

export const PUBLIC_CHECKLIST = {
  title: "Kelengkapan isian",
  link: "Buka Siap SNBP",
  rapor: "Nilai rapor",
  raporValue: (filled: number) => `${filled} dari 5 semester`,
  raporEmpty: "Belum diisi",
  prestasi: "Prestasi",
  prestasiValue: (n: number) => `${n} tercatat`,
  prestasiEmpty: "Opsional, belum ada",
  choices: "Pilihan prodi",
  choicesValue: (n: number) => `${n} pilihan`,
  choicesEmpty: "Belum dipilih",
  done: "Lengkap",
  todo: "Belum lengkap",
  optional: "Opsional",
};

export const PUBLIC_RESULT = {
  title: "Hasil rasionalisasi terakhir",
  link: "Lihat lengkap",
  computedAt: (date: string) => `Dihitung ${date}`,
  choice: (n: number) => `Pilihan ${n}`,
  disclaimer: "Ini estimasi, bukan jaminan diterima.",
  emptyTitle: "Belum ada hasil",
  emptyBody: "Isi nilai rapor dan pilih prodi tujuan, lalu hitung peluangmu. Hasilnya tersimpan di sini.",
  emptyCta: "Mulai rasionalisasi",
};

/** Kartu kecil: fitur lengkap ORBIDU tersedia lewat sekolah. Tidak ada gembok di tempat lain. */
export const PUBLIC_SCHOOL_CARD = {
  title: `Mau pakai ${BRAND.name} lengkap?`,
  body: `Tes gambaran minat bakat, ${BRAND.compassName}, Action Plan, dan latihan soal tersedia kalau sekolahmu bekerja sama dengan ${BRAND.name}.`,
  cta: "Kenalkan ke sekolahmu",
};

export const PUBLIC_PRESTASI = {
  title: "Prestasi",
  breadcrumbHome: "Dashboard",
  description: "Catat prestasi akademik dan non-akademikmu. Prestasi bisa kamu pilih sebagai pendukung saat menghitung peluang SNBP.",
  info: "Prestasi yang kamu catat di sini bisa dipilih (maksimal 3) di Siap SNBP.",
};

/** Kartu B Siap SNBP untuk akun publik: belum ada Action Plan untuk memilih mapel pilihan TKA. */
export const PUBLIC_SNBP_TKA = {
  noPlan: "Untuk sekarang yang dihitung nilai TKA mapel wajib. Mapel pilihan TKA bisa diisi kalau sekolahmu sudah memakai ORBIDU.",
};

/** Teks kartu C Siap SNBP untuk akun publik (prestasi dicatat di halaman Prestasi). */
export const PUBLIC_SNBP_ACHIEVEMENTS = {
  body: "Pilih maksimal 3 prestasi yang paling relevan dengan prodi pilihanmu. Diambil dari halaman Prestasi.",
  empty: "Belum ada prestasi yang dicatat. Prestasi tidak wajib, tapi bisa menambah peluang.",
};
