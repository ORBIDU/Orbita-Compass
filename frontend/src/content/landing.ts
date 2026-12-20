import { BRAND, type WhatsAppTopic } from "@/config/brand";
import { ROUTES } from "@/config/navigation";
import type { SnbpChoiceResult } from "@/types/snbp";

// Semua teks beranda dan kerangka halaman publik, mengikuti desain docs/design/publik.
// Komponen hanya menampilkan isi file ini; ubah teks di sini, bukan di komponen.

const B = BRAND.name;
const HI = BRAND.audience;

export const HEADER = {
  /** Tamu: ke halaman Daftar (SPEK bagian 13). Ajakan berlangganan sekolah ada di /untuk-sekolah. */
  daftar: "Daftar",
  masuk: "Masuk",
  /** Menu akun setelah masuk: ke portal sesuai peran. */
  dashboard: "Dashboard",
  logoLabel: `${B}, ke beranda`,
};

/**
 * Menu navbar halaman publik (desain docs/design/publik).
 * Menu hanya ditambahkan setelah halamannya ada: Kampus (12D), Latihan Soal (12E),
 * Rasionalisasi SNBP (12F). Berita (12C) dibatalkan. SPEK bagian 13.
 */
export const NAV = {
  label: "Menu utama",
  open: "Buka menu",
  close: "Tutup menu",
  items: [
    { label: "Beranda", to: ROUTES.landing },
    // Jurusan dan Kampus satu halaman (Eksplor); FAQ ada di bagian bawah beranda.
    { label: "Eksplor", to: ROUTES.eksplor },
    { label: "Latihan Soal", to: ROUTES.latihanSoal },
    { label: "Kemitraan Sekolah", to: ROUTES.untukSekolah },
    { label: "Tentang Kami", to: ROUTES.tentangKami },
  ],
};

export const HERO = {
  titleTop: "Temukan potensi diri,",
  titleBottom: "Raih mimpi sepenuh hati",
  subtitle: "Platform pendampingan pendidikan terarah bagi siswa SMA untuk mengeksplorasi pilihan terbaik dan mewujudkan masa depan.",
  /** Tamu: ke halaman Daftar. Sudah masuk: "Buka Portal". */
  primaryCta: "Daftar Gratis",
  primaryCtaLoggedIn: "Buka Portal",
  /** Scroll ke section Masalah. */
  secondaryCta: `Jelajahi ${B}`,
  schoolAlt: "Ilustrasi gedung sekolah dengan logo beberapa kampus",
  /** Kartu angka di panel angkasa; angkanya dari data kampus (getKampusStats). */
  stat: { kampus: "Kampus terdata", prodi: "Program studi" },
};

/**
 * Carousel logo kampus di bawah hero: 8 PTN, 5 perguruan tinggi luar negeri,
 * dan 3 sekolah kedinasan. Dua baris bergerak berlawanan arah, isinya berbeda
 * (tidak ada logo yang sama di kedua baris).
 * File logo diletakkan di `assets/publik/kampus/<slug>.(svg|png|webp)`. Selama
 * filenya belum ada, kartu menampilkan singkatan kampus. Ini daftar kampus tujuan
 * yang bisa dijelajahi, **bukan** daftar mitra, jadi teksnya jangan diubah menjadi "mitra".
 */
export const KAMPUS_STRIP = {
  label: "Jelajahi pilihan di kampus impianmu",
  /** Judul tampil: bagian depan biasa, aksen dengan font Pecita bergradient oranye. */
  titleLead: "Jelajahi pilihan di",
  titleAccent: "kampus impianmu",
  /** Baris atas: PTN (Universitas Sriwijaya diutamakan, tampil paling depan). */
  ptn: [
    { slug: "unsri", short: "UNSRI", name: "Universitas Sriwijaya" },
    { slug: "ui", short: "UI", name: "Universitas Indonesia" },
    { slug: "itb", short: "ITB", name: "Institut Teknologi Bandung" },
    { slug: "ugm", short: "UGM", name: "Universitas Gadjah Mada" },
    { slug: "ipb", short: "IPB", name: "IPB University" },
    { slug: "its", short: "ITS", name: "Institut Teknologi Sepuluh Nopember" },
    { slug: "unair", short: "UNAIR", name: "Universitas Airlangga" },
    { slug: "unpad", short: "UNPAD", name: "Universitas Padjadjaran" },
  ],
  /** Baris bawah: perguruan tinggi luar negeri dan sekolah kedinasan. */
  lainnya: [
    { slug: "nus", short: "NUS", name: "National University of Singapore" },
    { slug: "ntu", short: "NTU", name: "Nanyang Technological University" },
    { slug: "um", short: "UM", name: "Universiti Malaya" },
    { slug: "utokyo", short: "UTokyo", name: "The University of Tokyo" },
    { slug: "unimelb", short: "UniMelb", name: "The University of Melbourne" },
    { slug: "stis", short: "STIS", name: "Politeknik Statistika STIS" },
    { slug: "stan", short: "PKN STAN", name: "Politeknik Keuangan Negara STAN" },
    { slug: "ipdn", short: "IPDN", name: "Institut Pemerintahan Dalam Negeri" },
  ],
};

export const PROBLEM = {
  title: "Masih bingung harus mulai dari mana?",
  /** Urutan dan bentuk gelembung sama dengan desain (gambar gelembung di assets/publik/masalah). */
  bubbles: [
    { text: "PTN, PTS, Kedinasan, atau PTLN, ya? Kok pilihannya banyak banget...", shape: "kotakKanan" },
    { text: "Masih bingung harus mulai dari mana :(", shape: "oval" },
    { text: "Aku gatau potensi-ku di bidang apa...", shape: "bebas" },
    { text: "Kalau aku suka ini, berarti jurusannya apa yaa?", shape: "kotakKiri" },
  ] as const,
};

export const TENANG = {
  lead: `Tenang ${HI}, ada`,
  points: ["Membantumu mengenali diri,", "Menemukan arah pendidikan,", "Mengeksplorasi pilihan,", "Mengambil langkah yang lebih terarah"],
};

// ─── Preview fitur gratis (SPEK bagian 13) ─────────────────────────────────────

/** Preview Rasionalisasi SNBP: penjelasan singkat dan contoh hasil berlabel "Contoh tampilan". */
export const RASIONALISASI_PREVIEW = {
  kicker: "Rasionalisasi SNBP",
  title: "Seberapa besar peluangmu lolos SNBP?",
  subtitle:
    "Masukkan nilai rapor, prestasi, dan pilihan prodimu. Kami bantu baca posisimu, lengkap dengan alasan dan saran langkah berikutnya.",
  factorsLabel: "Yang kami perhatikan",
  factors: [
    { icon: "rapor", title: "Rata-rata dan tren rapor", body: "Nilai semester 1–5, termasuk naik atau turunnya." },
    { icon: "mapel", title: "Mapel pendukung prodi", body: "Nilai mapel yang paling berkaitan dengan prodi pilihanmu." },
    { icon: "prestasi", title: "Prestasi pilihanmu", body: "Sampai 3 prestasi terbaik, dari tingkat sekolah sampai internasional." },
    { icon: "tka", title: "Nilai TKA", body: "Opsional. Kalau sudah ada, ikut jadi bahan pertimbangan." },
  ] as const,
  sampleNote: "Contoh tampilan. Data di bawah ini bukan hasil siswa sungguhan.",
  /** Data karangan untuk ilustrasi, selalu diberi label "Contoh tampilan". */
  choices: [
    {
      universityId: "contoh-1",
      universityName: "Universitas Sriwijaya",
      majorId: "contoh-1",
      majorName: "Teknik Informatika",
      category: "aman",
      factors: [
        { direction: "up", text: "Rata-rata rapor 88,4 dan naik di setiap semester" },
        { direction: "up", text: "Nilai Matematika dan Informatika di atas rata-ratamu" },
        { direction: "up", text: "Juara 2 olimpiade informatika tingkat provinsi" },
      ],
    },
    {
      universityId: "contoh-2",
      universityName: "Universitas Indonesia",
      majorId: "contoh-2",
      majorName: "Sistem Informasi",
      category: "waspada",
      factors: [
        { direction: "up", text: "Rata-rata rapor 88,4 dan naik di setiap semester" },
        { direction: "down", text: "Nilai Ekonomi sebagai mapel pendukung belum menonjol" },
      ],
    },
  ] satisfies SnbpChoiceResult[],
  disclaimer: "Hasilnya estimasi, bukan jaminan. Kelulusan SNBP tetap mengikuti ketentuan resmi SNPMB.",
  ctaGuest: "Daftar dan cek peluangmu",
  ctaLoggedIn: "Buka Siap SNBP",
};

export type RasionalisasiFactorIcon = (typeof RASIONALISASI_PREVIEW.factors)[number]["icon"];

/** Preview Eksplor Jurusan: beberapa jurusan pilihan, sisanya di /jurusan. */
export const JURUSAN_PREVIEW = {
  kicker: "Eksplor Jurusan",
  title: "Kenali jurusan sebelum memilih",
  subtitle: "Cari tahu apa yang dipelajari, prospek kariernya, dan kampus yang membukanya.",
  /** Slug jurusan yang ditampilkan (6 kartu: 2 baris × 3 di desktop). Dipilih supaya bidangnya beragam. */
  slugs: ["informatika", "kedokteran", "manajemen", "psikologi", "ilmu-hukum", "desain-komunikasi-visual"],
  cta: "Lihat semua jurusan",
};

export const KAMPUS_PREVIEW = {
  kicker: "Eksplor Kampus",
  title: "Kenali kampus impianmu",
  subtitle: "Dari PTN, swasta, sekolah kedinasan, sampai luar negeri. Lihat prodi dan daya tampungnya dalam satu tempat.",
  /**
   * Id kampus di data tim (src/data/kampus/) yang ditampilkan (6 kartu: 2 baris × 3 di desktop).
   * Dipilih supaya jenisnya beragam dan semuanya punya logo: UI, ITB, Unsri, Telkom, PKN STAN, NUS.
   */
  ids: ["U20", "U25", "U15", "US123", "K1", "UL1"],
  cta: "Lihat semua kampus",
};

/**
 * Preview Latihan Soal: satu contoh soal yang bisa dijawab langsung tanpa akun.
 * Soal ini memang dibuat untuk umum, jadi kunci dan pembahasannya boleh ada di
 * browser. Soal latihan sungguhan tetap dinilai di server (API_CONTRACT 12.5).
 */
export const CONTOH_SOAL = {
  kicker: "Latihan Soal",
  title: "Coba satu soal dulu, yuk!",
  subtitle: "Latihan SNBT, TKA, dan SKD dilengkapi pembahasan supaya kamu tahu letak salahnya.",
  label: "Contoh soal SNBT · Penalaran Umum",
  question: {
    text: "Bilangan berikutnya dari pola 2, 5, 10, 17, 26, … adalah …",
    options: ["35", "36", "37", "38", "39"],
    answer: 2,
    explanation: "Selisih antarsuku adalah 3, 5, 7, 9, jadi selisihnya selalu bertambah 2. Selisih berikutnya 11, sehingga suku berikutnya 26 + 11 = 37.",
  },
  optionsLabel: "Pilihan jawaban",
  check: "Cek jawaban",
  retry: "Coba lagi",
  pickFirst: "Pilih satu jawaban dulu, ya.",
  correct: "Jawabanmu benar!",
  wrong: (answer: string) => `Belum tepat. Jawaban yang benar: ${answer}.`,
  explanationTitle: "Pembahasan",
  ctaGuest: "Daftar dan mulai latihan",
  ctaLoggedIn: "Ayo latihan",
};

/** Dipakai kartu jurusan di /jurusan. */
export const JURUSAN_SECTION = {
  photoPlaceholder: "Foto jurusan",
};

export const FINAL_CTA = {
  kicker: BRAND.tagline,
  titleTop: "Setiap mimpi punya jalurnya.",
  titleBottom: `Temukan orbitmu bersama ${B}.`,
  subtitle: "Mulai dari memahami diri. Bergerak dengan arah. Bertumbuh melalui setiap langkah.",
  /** Tamu: ke halaman Daftar. Sudah masuk: ke portal. */
  cta: "Daftar Gratis",
  ctaLoggedIn: "Buka Portal",
};

export type FooterLink = { label: string; to: string } | { label: string; whatsapp: WhatsAppTopic };

export const FOOTER = {
  description: "Smart companion untuk membantu siswa memahami diri, menemukan arah, dan mengambil langkah menuju masa depan.",
  columns: [
    {
      // Link fitur ditambah per tahap Fase 12 setelah halamannya ada (SPEK bagian 13).
      title: "Fitur",
      links: [
        { label: "Cek Peluang SNBP", to: `${ROUTES.landing}#rasionalisasi` },
        { label: "Eksplor Jurusan", to: ROUTES.jurusan },
        { label: "Eksplor Kampus", to: ROUTES.kampus },
        { label: "Latihan Soal", to: ROUTES.latihanSoal },
      ],
    },
    {
      title: "Kolaborasi",
      links: [
        { label: "Kemitraan Sekolah", to: ROUTES.untukSekolah },
        { label: "Tentang Kami", to: ROUTES.tentangKami },
        { label: "FAQ", to: ROUTES.faq },
        { label: "Hubungi Kami", to: ROUTES.kontak },
      ],
    },
  ] satisfies { title: string; links: FooterLink[] }[],
  copyright: (year: number) => `© ${year} ${B}. Hak cipta dilindungi.`,
  location: BRAND.location,
};

export const CONSULT = {
  title: "Ayo konsultasi!",
  subtitle: "Tanya lewat WhatsApp",
  ariaLabel: "Ayo konsultasi lewat WhatsApp",
};
