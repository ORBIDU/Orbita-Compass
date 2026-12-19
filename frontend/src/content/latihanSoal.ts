// Teks halaman pengenalan Latihan Soal (/latihan-soal, SPEK 12E). Gaya halamannya
// mengambil inspirasi dari situs belajar UTBK (maskot di tengah, ikon melayang,
// contoh tampilan fitur), dengan tema gelap ORBIDU. Latihannya dikerjakan di dashboard.

import { BRAND } from "@/config/brand";
import type { SnbpCategory } from "@/types/snbp";

const B = BRAND.name;

export const LATIHAN_HERO = {
  kicker: "Latihan soal UTBK-SNBT dan cek peluang SNBP",
  titleTop: "Latihan rutin,",
  titleAccent: "makin siap ujian",
  subtitle: "Kerjakan soal per subtes, langsung lihat pembahasannya, dan pantau perkembanganmu di dashboard.",
  ctaGuest: "Daftar gratis dan mulai latihan",
  masukPrefix: "Sudah punya akun?",
  masuk: "Masuk",
  ctaLoggedIn: "Buka dashboard latihan",
};

export const LATIHAN_FITUR = {
  titleTop: "Kenapa latihan di",
  titleBottom: "bikin kamu lebih siap?",
  subtitle: "Satu tempat buat latihan, tryout, dan cek peluang SNBP.",
  contoh: "Contoh tampilan",
  soal: {
    kicker: "Pembahasan",
    titleAccent: "Setiap soal",
    title: "ada pembahasannya",
    body: "Pilih jawaban, cek, lalu baca pembahasannya saat itu juga. Jadi kamu paham caranya, bukan cuma tahu kuncinya.",
    label: "Penalaran Umum",
    number: "Soal 3",
    /** Soal karangan untuk contoh tampilan (bukan dari bank soal). */
    question: "Semua peserta lomba sains memakai kartu identitas. Sebagian peserta lomba sains adalah siswa kelas 11. Simpulan yang pasti benar adalah ...",
    options: [
      "Semua siswa kelas 11 ikut lomba sains",
      "Sebagian pemakai kartu identitas adalah siswa kelas 11",
      "Siswa kelas 11 tidak memakai kartu identitas",
      "Semua pemakai kartu identitas ikut lomba sains",
    ],
    answer: 1,
    benar: "Jawabanmu benar",
    explanationLabel: "Pembahasan",
    explanation: "Siswa kelas 11 yang ikut lomba pasti memakai kartu identitas, jadi sebagian pemakai kartu adalah siswa kelas 11.",
  },
  analisis: {
    kicker: "Analisis",
    titleAccent: "Tahu subtes",
    title: "yang paling perlu dilatih",
    body: "Akurasi setiap subtes tercatat otomatis. Subtes dengan akurasi terendah diberi tanda, jadi kamu tahu harus fokus ke mana.",
    cardTitle: "Akurasi per subtes",
    /** Angka karangan untuk contoh tampilan. */
    bars: [
      { subtes: "PU", value: 78 },
      { subtes: "PPU", value: 70 },
      { subtes: "PBM", value: 82 },
      { subtes: "PK", value: 46 },
      { subtes: "LBI", value: 74 },
      { subtes: "LBE", value: 66 },
      { subtes: "PM", value: 52 },
    ],
    weakBelow: 60,
    focus: "Paling perlu dilatih: PK dan PM",
  },
  tryout: {
    kicker: "Tryout",
    titleAccent: "Tryout",
    title: "dengan waktu seperti ujian",
    body: "Ada timer per subtes, tanda ragu-ragu, dan laporan skor setelah selesai. Biar nggak kaget pas hari H.",
    cardTitle: "Tryout UTBK-SNBT",
    timer: "24:13",
    progress: "Soal 12 dari 20",
    legend: { dijawab: "Dijawab", ragu: "Ragu-ragu", belum: "Belum" },
  },
  snbp: {
    kicker: "Rasionalisasi SNBP",
    titleAccent: "Cek peluang SNBP",
    title: "dari nilai rapormu",
    body: "Masukkan nilai rapor, prestasi, dan prodi pilihanmu. Kamu dapat gambaran peluang lengkap dengan alasannya.",
    cardTitle: "Peluang pilihanmu",
    /** Contoh karangan; label kategori diambil dari Siap SNBP. */
    rows: [
      { prodi: "Teknik Informatika", kampus: "Universitas Sriwijaya", category: "aman" },
      { prodi: "Sistem Informasi", kampus: "Universitas Indonesia", category: "waspada" },
      { prodi: "Ilmu Komputer", kampus: "Universitas Gadjah Mada", category: "berisiko" },
    ] as { prodi: string; kampus: string; category: SnbpCategory }[],
  },
};

export const LATIHAN_PILIHAN = {
  title: "Mau latihan apa dulu?",
  subtitle: "Pilih salah satu, nanti kamu langsung dibawa ke dashboard.",
  items: {
    snbt: { title: "Latihan UTBK-SNBT", desc: "7 subtes dan tryout" },
    snbp: { title: "Rasionalisasi SNBP", desc: "Cek peluang dari rapor" },
    tka: { title: "Latihan TKA", desc: "Mapel wajib dan mapel pilihan" },
    skd: { title: "Latihan SKD", desc: "TWK, TIU, dan TKP" },
    mandiri: { title: "Ujian Mandiri", desc: "Ujian mandiri kampus" },
  },
  soon: "Segera hadir",
  guestNote: "Daftar gratis dulu, ya",
};

export const LATIHAN_CTA = {
  title: "Siap latihan hari ini?",
  subtitle: `Mulai dari satu subtes dulu. ${B} simpan progresmu supaya kamu tahu perkembangannya.`,
};
