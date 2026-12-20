// Teks halaman Siap SNBP, mengikuti docs/design/portal/Portal-SiapSNBP.dc.html.

import { BRAND } from "@/config/brand";
import type { SnbpCategory } from "@/types/snbp";

export const SNBP_HEADER = {
  breadcrumbHome: "Dashboard",
  breadcrumbSection: "Persiapan",
  title: "Siap SNBP",
  description: "Perkirakan peluangmu di SNBP dari nilai rapor, nilai TKA, prestasi, dan pilihan prodi, lalu susun strategi pendaftaranmu.",
};

/** Label daftar langkah (untuk pembaca layar). */
export const SNBP_STEPS_LABEL = "Langkah rasionalisasi";

export const SNBP_STEPS = [
  { label: "Input data", sub: "Rapor, TKA, prestasi, prodi" },
  { label: "Review", sub: "Periksa sebelum dihitung" },
  { label: "Hasil", sub: "Peluang dan strategi" },
];

export const SNBP_RAPOR = {
  title: "Nilai rapor",
  auto: "Otomatis dari Analisis Potensi",
  semester: (n: number) => `Semester ${n}`,
  missing: "Belum ada",
  average: "Rata-rata",
  note: (used: string, missing: string | null) =>
    missing
      ? `SNBP memakai nilai semester 1 sampai 5. Untuk sekarang dihitung dari ${used}, dan ${missing} ikut masuk setelah rapornya diinput sekolah.`
      : `SNBP memakai nilai semester 1 sampai 5. Rata-rata dihitung dari ${used}.`,
  emptyTitle: "Nilai rapormu belum diinput sekolah",
  emptyBody: "Rasionalisasi SNBP butuh nilai rapor. Kalau rapor sudah dibagikan tapi belum muncul, tanyakan ke wali kelasmu.",
};

/**
 * Rapor diisi sendiri oleh akun publik Siap SNBP (API_CONTRACT 19.5).
 * Akun sekolah tetap memakai SNBP_RAPOR (rapor dari sekolah).
 */
export const SNBP_RAPOR_SELF = {
  badge: "Diisi sendiri",
  note: (used: string, missing: string | null) =>
    missing
      ? `SNBP memakai nilai semester 1 sampai 5. Untuk sekarang dihitung dari ${used}. Lengkapi ${missing} supaya hasilnya lebih tepat.`
      : `SNBP memakai nilai semester 1 sampai 5. Rata-rata dihitung dari ${used}.`,
  emptyTitle: "Isi nilai rapormu dulu",
  emptyBody: "Rasionalisasi SNBP butuh nilai rapor semester 1 sampai 5. Siapkan rapormu, lalu isi nilai akhir tiap mapel.",
  open: "Isi nilai rapor",
  edit: "Ubah nilai rapor",
  editor: {
    title: "Isi nilai rapor",
    close: "Tutup",
    honesty: "Isi sesuai rapor aslimu ya. Nilai yang tidak sesuai bikin hasil rasionalisasi meleset.",
    tabsLabel: "Pilih semester",
    tab: (n: number) => `Sem ${n}`,
    filled: "terisi",
    semesterTitle: (n: number, grade: number, term: string) => `Semester ${n} · Kelas ${["X", "XI", "XII"][grade - 10]} ${term}`,
    subject: "Mapel",
    score: "Nilai",
    subjectLabel: (i: number) => `Nama mapel ke-${i}`,
    scoreLabel: (subject: string, i: number) => (subject ? `Nilai ${subject}` : `Nilai mapel ke-${i}`),
    remove: (subject: string) => (subject ? `Hapus ${subject}` : "Hapus baris ini"),
    add: "Tambah mapel",
    copyFrom: (n: number) => `Pakai daftar mapel semester ${n}`,
    resetDefault: "Pakai mapel inti (B. Indonesia, Matematika, B. Inggris)",
    placeholderScore: "Nilai 0–100",
    placeholderSubject: "Nama mapel",
    save: (n: number) => `Simpan semester ${n}`,
    saveShort: "Simpan",
    saving: "Menyimpan...",
    saved: (n: number) => `Nilai semester ${n} tersimpan.`,
    unsaved: "Belum disimpan",
    errors: {
      scoreEmpty: "Isi nilainya, atau hapus mapel ini.",
      scoreInvalid: "Nilai harus angka 0 sampai 100.",
      subjectEmpty: "Isi nama mapelnya.",
      duplicate: "Mapel ini sudah ada di semester ini.",
      summary: "Masih ada isian yang perlu dicek.",
      save: "Nilai belum tersimpan. Coba lagi sebentar lagi.",
    },
    emptySemester: "Semester ini belum ada nilainya. Kosongkan saja kalau rapornya belum dibagikan.",
    /** Scan foto rapor (API_CONTRACT bagian 21). */
    scan: {
      title: "Isi otomatis dari foto rapor",
      body: (sem: number) => `Foto halaman nilai rapor semester ${sem}. Kami ambil nilai pengetahuan tiap mapel, nilai keterampilan diabaikan.`,
      pick: "Pilih atau ambil foto",
      change: "Ganti foto",
      read: "Baca nilai",
      reading: "Membaca nilai pengetahuan...",
      previewAlt: (sem: number) => `Pratinjau foto rapor semester ${sem}`,
      tips: "Foto lurus dari atas, terang, dan semua angka kelihatan jelas.",
      done: (n: number) => `${n} nilai terbaca dan sudah diisi di bawah. Cek lagi sebelum disimpan.`,
      doneUnsure: (n: number) => `${n} nilai ditandai kuning karena kurang jelas. Cocokkan dengan rapormu.`,
      empty: "Tidak ada nilai yang terbaca. Coba foto ulang dengan cahaya lebih terang.",
      replaceNote: "Isian semester ini akan diganti hasil foto.",
      errors: {
        tipe: "Pakai foto berformat JPG, PNG, atau WEBP.",
        ukuran: "Fotonya terlalu besar (maksimal 15 MB).",
        baca: "Foto tidak bisa dibuka. Coba foto lain.",
        gagal: "Nilai belum bisa dibaca. Coba lagi sebentar lagi, atau isi manual.",
      },
    },
    unsure: "Cek lagi",
    unsureLabel: (subject: string) => `Nilai ${subject} kurang jelas di foto, cek lagi`,
  },
};

export const SNBP_TKA = {
  title: "Nilai TKA",
  optional: "(opsional)",
  toggle: "Aku sudah punya nilai TKA",
  off: "Nilai TKA biasanya keluar beberapa minggu setelah tes. Tanpa nilai TKA, rasionalisasi tetap jalan memakai rapor dan prestasi.",
  required: "Mapel wajib",
  electives: "Mapel pilihan",
  fromPlan: "Dari pengaturan Action Plan",
  noPlan: "Mapel pilihan TKA diambil dari pengaturan Action Plan. Pilih fokus TKA dan mapel pilihanmu di sana dulu.",
  noPlanCta: "Atur di Action Plan",
  placeholder: "0–100",
  hint: "Isi sesuai sertifikat hasil TKA. Kosongkan mapel yang belum ada nilainya.",
  invalid: "Isi angka 0 sampai 100.",
};

export const SNBP_ACHIEVEMENTS = {
  title: "Prestasi pendukung",
  count: (n: number, max: number) => `${n} dari ${max} dipilih`,
  body: "Pilih maksimal 3 prestasi yang paling relevan dengan prodi pilihanmu. Diambil dari tab Prestasi di Analisis Potensi.",
  noFile: "Sertifikat belum diunggah",
  meta: (level: string, rank: string | null, year: number) => [level, rank, year].filter(Boolean).join(", "),
  empty: "Belum ada prestasi di Analisis Potensi. Prestasi tidak wajib, tapi bisa menambah peluang.",
  emptyCta: "Tambah prestasi",
};

export const SNBP_CHOICES = {
  title: "Pilihan prodi",
  choice: (n: number) => `Pilihan ${n}`,
  optional: "Opsional",
  fromProfile: "Dari target prodimu",
  fromCompass: `Dari target ${BRAND.compassName}`,
  campus: "Kampus",
  prodi: "Prodi",
  campusPlaceholder: "Pilih kampus",
  prodiPlaceholder: "Pilih prodi",
  prodiDisabled: "Pilih kampus dulu",
  clear: "Kosongkan",
  locked: "Isi Pilihan 1 dulu, ya",
  campusNote: "Daftar kampus berisi PTN akademik, PTN vokasi, dan PTKIN. Kampus peserta SNBP mengikuti ketentuan resmi SNPMB setiap tahun.",
  rulesNote: "Aturan pemilihan prodi SNBP bisa berubah tiap tahun. Cek ketentuan terbaru di laman resmi SNPMB sebelum mendaftar.",
  same: "Pilihan 2 sama dengan pilihan 1. Pilih prodi atau kampus lain.",
};

export const SNBP_CHECK = {
  title: "Kelengkapan data",
  rapor: "Nilai rapor",
  raporOk: (sems: string) => `Sem ${sems}`,
  raporMissing: "Belum ada",
  tka: "Nilai TKA",
  tkaOk: "Diisi",
  optional: "Opsional",
  achievements: "Prestasi",
  achievementsOk: (n: number) => `${n} dipilih`,
  achievementsNone: "Belum dipilih",
  choices: "Pilihan prodi",
  choicesOk: (n: number) => `${n} pilihan`,
  choicesNone: "Belum dipilih",
  next: "Lanjut ke review",
  needRapor: "Butuh nilai rapor untuk melanjutkan.",
  needChoice: "Pilih minimal satu prodi untuk melanjutkan.",
  needValidTka: "Perbaiki nilai TKA yang belum sesuai.",
  progress: (done: number, total: number) => `${done} dari ${total} bagian terisi`,
  siap: "Siap direview",
  belum: "Lengkapi dulu, ya",
  pilihanTitle: "Pilihanmu",
  pilihanKosong: "Belum ada kampus yang dipilih. Pilih di bagian D, nanti muncul di sini.",
  prodiBelum: "Prodi belum dipilih",
  tipsTitle: "Tips biar hasilnya akurat",
  tips: [
    "Isi nilai rapor sesuai rapor aslimu, semester 1 sampai 5.",
    "Pilih prestasi yang paling tinggi tingkatnya.",
    "Coba dua pilihan dengan tingkat persaingan berbeda.",
  ],
};

export const SNBP_REVIEW = {
  title: "Periksa lagi datamu",
  edit: "Ubah",
  rows: { rapor: "Nilai rapor", tka: "Nilai TKA", achievements: "Prestasi", choices: "Pilihan prodi" },
  rapor: (avg: string, sems: string) => `Rata-rata ${avg} dari ${sems}`,
  tkaNone: "Tidak diisi",
  none: "Tidak ada",
  choice: (n: number, prodi: string, kampus: string) => `Pilihan ${n}: ${prodi}, ${kampus}.`,
  asideTitle: "Sebelum dihitung",
  missingSem: (missing: string, used: string) => `${missing} belum tersedia, jadi hasil memakai ${used}.`,
  noTka: "Nilai TKA belum diisi. Tidak apa-apa, ini opsional.",
  noAchievement: "Belum ada prestasi yang dipilih. Rasionalisasi tetap jalan dari rapor.",
  calculate: "Lihat hasil rasionalisasi",
  calculating: "Menghitung peluangmu...",
  back: "Kembali ke input",
  error: "Rasionalisasi gagal dihitung. Coba lagi.",
};

export const SNBP_RESULT = {
  category: { aman: "Aman", waspada: "Waspada", berisiko: "Berisiko" } as Record<SnbpCategory, string>,
  scale: ["Berisiko", "Waspada", "Aman"],
  factorsTitle: "Yang mempengaruhi",
  up: "Menambah peluang",
  down: "Mengurangi peluang",
  target: "Jadikan target prodi",
  isTarget: "Target prodi utama",
  targetError: "Target gagal disimpan. Coba lagi.",
  strategyTitle: "Strategi dan saran",
  planCta: "Atur latihan SNBT di Action Plan",
  recalc: "Hitung ulang",
  computedAt: (date: string) => `Dihitung ${date}`,
  disclaimerStrong: "Ini estimasi, bukan jaminan.",
  disclaimer: `Hasilnya dihitung dari rapor, prestasi, nilai TKA (kalau diisi), dan pilihan prodimu. ${BRAND.name} belum memakai data resmi daya tampung dan keketatan tiap prodi, jadi gunakan sebagai bahan diskusi dengan guru BK.`,
  temporary: "Cara hitung sementara, menunggu rumus resmi dari tim.",
};

/** Kalimat faktor dan saran yang disusun simulasi rasionalisasi (mocks/snbpEngine.ts). */
export const SNBP_FACTORS = {
  raporHigh: (avg: string, trend: string) => `Rata-rata rapor ${avg}${trend}`,
  raporLow: (avg: string) => `Rata-rata rapor ${avg} masih di bawah 80`,
  trendUp: " dan naik di setiap semester",
  trendMostlyUp: " dan cenderung naik",
  trendDown: (avg: string) => `Rata-rata rapor ${avg}, tapi nilainya turun di semester terakhir`,
  supportUp: (subjects: string) => `${subjects}, mapel pendukung prodi ini, di atas rata-rata nilaimu`,
  supportDown: (subjects: string) => `${subjects}, mapel pendukung prodi ini, di bawah rata-rata nilaimu`,
  achievement: (title: string, level: string) => `Prestasi ${title} tingkat ${level.toLowerCase()}`,
  tkaUp: (avg: string) => `Rata-rata nilai TKA ${avg}`,
  tkaDown: (avg: string) => `Rata-rata nilai TKA ${avg} masih di bawah 70`,
  missingSem: (sems: string) => `${sems} belum ikut dihitung`,
};

export const SNBP_STRATEGY = {
  bothSame: (cat: string) =>
    `Kedua pilihan berada di kategori ${cat}. Persaingan tiap prodi belum ikut dihitung, jadi cek daya tampung dan peminatnya di laman SNPMB sebelum menentukan urutan.`,
  mixed: (first: string, second: string) =>
    `Pilihan 1 ${first}, pilihan 2 ${second}. Kombinasi satu pilihan realistis dan satu pilihan impian umum dipakai, asalkan urutannya sesuai prioritasmu.`,
  single: (cat: string) => `Pilihanmu berada di kategori ${cat}. Pertimbangkan menambah pilihan 2 sebagai cadangan.`,
  risky: "Peluang SNBP-mu masih menantang. Jadikan SNBT jalur utama dan tetap jaga nilai rapormu.",
  uploadCertificate: (title: string) => `Unggah sertifikat ${title} supaya bisa dilampirkan.`,
  keepSemester: (sem: string, subjects: string | null) =>
    subjects ? `Jaga nilai ${sem}, terutama ${subjects}.` : `Jaga nilai ${sem}.`,
  addTka: "Isi nilai TKA setelah keluar, lalu hitung ulang.",
  snbtBackup: "Tetap siapkan SNBT sebagai jalur cadangan.",
};
