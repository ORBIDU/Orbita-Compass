import { BRAND } from "@/config/brand";
import { ROUTES } from "@/config/navigation";
import type { SnbpChoiceResult } from "@/types/snbp";

// Teks Siap SNBP publik (siap-snbp.orbidu.com, SPEK_SISWA bagian 12).
// Komponen landing hanya menampilkan isi file ini.

const HI = BRAND.audience;

/** Menu navbar publik saat mode situs Siap SNBP. */
export const SNBP_NAV_ITEMS = [
  { label: "Beranda", to: ROUTES.landing },
  { label: "Eksplor Jurusan", to: ROUTES.jurusan },
  { label: `Tentang ${BRAND.name}`, to: ROUTES.tentangKami },
];

/** Kolom footer di mode Siap SNBP: link ke section landing ini, lalu kolom Kolaborasi yang sama. */
export const SNBP_FOOTER_COLUMN = {
  title: "Siap SNBP",
  links: [
    { label: "Caranya", to: `${ROUTES.landing}#caranya` },
    { label: "Contoh hasil", to: `${ROUTES.landing}#contoh` },
    { label: "FAQ Siap SNBP", to: `${ROUTES.landing}#faq-snbp` },
  ],
};

export const SNBP_HEADER = {
  daftar: "Daftar",
  /** Label kecil di samping logo. */
  logoBadge: "Siap SNBP",
  logoLabel: `${BRAND.snbpName}, ke beranda`,
};

/** Tombol ajakan yang dipakai di beberapa section. */
export const SNBP_CTA = {
  guest: "Daftar dan cek peluangmu",
  masuk: "Sudah punya akun? Masuk",
  loggedIn: "Buka Siap SNBP",
};

export const SNBP_HERO = {
  badge: BRAND.snbpName,
  titleLead: "Seberapa besar peluangmu lolos ",
  /** Kata penekanan dengan font aksen. */
  titleAccent: "SNBP?",
  subtitle:
    "Masukkan nilai rapor, prestasi, dan pilihan prodimu. Kami bantu baca posisimu, lengkap dengan alasan dan saran langkah berikutnya.",
  /** Kartu contoh yang melayang di ilustrasi hero. */
  sample: {
    label: "Contoh hasil",
    rows: [
      { choice: "Pilihan 1", prodi: "Teknik Informatika", category: "aman" as const },
      { choice: "Pilihan 2", prodi: "Sistem Informasi", category: "waspada" as const },
    ],
  },
};

export const SNBP_MASALAH = {
  kicker: "Kenapa perlu rasionalisasi?",
  title: "Pertanyaan yang sering muncul menjelang SNBP",
  imageAlt: "Ilustrasi siswa yang sedang bingung",
  questions: [
    "Nilai raporku cukup nggak buat prodi impianku?",
    "Pilihan 1 dan 2 sebaiknya prodi apa biar nggak sia-sia?",
    "Prestasi yang kupunya ngaruh nggak sih?",
  ],
  answer: `Daripada menebak-nebak, ${BRAND.snbpName} membaca data yang kamu isi dan menjelaskan posisimu dengan bahasa yang gampang dipahami.`,
};

export const SNBP_FAKTOR = {
  kicker: "Yang kami perhatikan",
  title: "Dihitung dari data yang benar-benar kamu punya",
  subtitle: "Tidak ada angka karangan. Bagian yang belum kamu isi ditandai, bukan ditebak.",
  items: [
    { icon: "rapor", title: "Rata-rata dan tren rapor", body: "Nilai semester 1–5, termasuk apakah nilaimu naik atau turun dari semester ke semester." },
    { icon: "mapel", title: "Mapel pendukung prodi", body: "Nilai mapel yang paling berkaitan dengan prodi yang kamu pilih." },
    { icon: "prestasi", title: "Prestasi pilihanmu", body: "Sampai 3 prestasi terbaik, dari tingkat sekolah sampai internasional." },
    { icon: "tka", title: "Nilai TKA", body: "Opsional. Kalau sudah ada, nilai TKA ikut jadi bahan pertimbangan." },
  ] as const,
};

export type SnbpFaktorIcon = (typeof SNBP_FAKTOR.items)[number]["icon"];

export const SNBP_LANGKAH = {
  kicker: "Caranya",
  title: "Tiga langkah, selesai dalam beberapa menit",
  steps: [
    { title: "Daftar", body: "Buat akun, lalu isi kelas dan sekolahmu." },
    { title: "Isi data", body: "Masukkan nilai rapor semester 1–5, prestasi, dan satu atau dua pilihan prodi." },
    { title: "Lihat hasil", body: "Lihat kategori peluang tiap pilihan beserta alasan dan saran yang bisa kamu lakukan." },
  ],
};

/** Contoh tampilan hasil. Data karangan untuk ilustrasi, selalu diberi label "Contoh". */
export const SNBP_CONTOH = {
  kicker: "Contoh hasil",
  title: "Hasil yang jelas, lengkap dengan alasannya",
  subtitle: "Setiap pilihan prodi mendapat kategori Aman, Waspada, atau Berisiko, tanpa persentase yang menyesatkan.",
  sampleNote: "Contoh tampilan. Data di bawah ini bukan hasil siswa sungguhan.",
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
  strategyTitle: "Saran strategi",
  strategy: "Pilihan 1 sudah kuat. Untuk pilihan 2, pertimbangkan prodi dengan mapel pendukung yang lebih sesuai dengan nilaimu.",
  disclaimer: "Hasilnya estimasi, bukan jaminan. Kelulusan SNBP tetap mengikuti ketentuan resmi SNPMB.",
};

export const SNBP_FAQ = {
  kicker: "FAQ",
  title: "Yang sering ditanyakan",
  items: [
    {
      q: "Siapa yang bisa memakai Siap SNBP?",
      a: "Siswa SMA, SMK, dan MA. Kelas 12 bisa langsung memakai rapor semester 1–5. Kelas 10 dan 11 juga boleh mencoba dengan semester yang sudah ada, supaya tahu apa yang perlu dijaga dari sekarang.",
    },
    {
      q: "Apakah hasilnya pasti?",
      a: "Tidak. Hasilnya estimasi untuk membantu kamu menyusun pilihan, bukan jaminan lolos. Kelulusan SNBP tetap mengikuti ketentuan resmi SNPMB.",
    },
    {
      q: "Aku belum tahu masuk siswa eligible atau belum. Boleh coba?",
      a: "Boleh. Status eligible ditentukan sekolah. Sambil menunggu pengumuman, kamu tetap bisa melihat posisimu dan menyiapkan pilihan prodi.",
    },
    {
      q: "Kenapa harus daftar dulu?",
      a: "Supaya isian dan hasilmu tersimpan, jadi kamu bisa membukanya lagi dan memperbaruinya kapan saja tanpa mengisi ulang.",
    },
    {
      q: "Kenapa ada persetujuan orang tua/wali?",
      a: `Sebagian besar pengguna masih di bawah umur, jadi ${BRAND.name} meminta kamu memastikan orang tua/wali sudah tahu kamu memakai layanan ini.`,
    },
    {
      q: `Apa bedanya dengan ${BRAND.name} versi lengkap?`,
      a: `${BRAND.name} versi lengkap hadir lewat sekolah: tes gambaran minat bakat, ${BRAND.compassName}, Action Plan, dan latihan soal, dipantau bersama guru BK dan wali kelas.`,
      link: { label: "Lihat untuk sekolah", to: ROUTES.untukSekolah },
    },
  ] as { q: string; a: string; link?: { label: string; to: string } }[],
};

export const SNBP_PENUTUP = {
  title: `Yuk, cek peluang SNBP-mu, ${HI}!`,
  body: "Isi datamu sekali, lalu perbarui kapan saja saat nilai atau pilihan prodimu berubah.",
};
