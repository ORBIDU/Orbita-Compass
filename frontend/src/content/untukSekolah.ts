import { BRAND } from "@/config/brand";

// Teks halaman Kemitraan Sekolah (/sekolah, dulu "Untuk Sekolah"), hero dan bagian navy mengikuti
// docs/design/publik/UntukSekolah-Desktop.jpg. Beberapa teks desain disesuaikan
// supaya sesuai kondisi produk (dicatat di docs/design/publik/README.md):
// salah ketik diperbaiki, judul kartu Wali Kelas tidak lagi sama dengan kartu
// Siswa, poin Guru BK yang dobel diganti, dan "umpan balik real-time" dihapus.

const B = BRAND.name;

export const SEKOLAH_PAGE_TITLE = "Kemitraan Sekolah";

export const SEKOLAH_HERO = {
  kicker: "Kemitraan Sekolah",
  titleTop: "Mendampingi setiap langkah siswa,",
  titleLead: "dengan ",
  titleAccent: "lebih terarah",
  body: {
    before: "Kami percaya setiap siswa punya potensi, perjalanan, dan tujuan pendidikan yang berbeda. ",
    brand: B,
    after: " hadir untuk membantu mereka mengenali diri, menemukan arah, dan mengambil langkah menuju tujuan tersebut.",
  },
  cta: `Hadirkan ${B} di sekolahmu`,
  ctaKedua: "Lihat cara kerjanya",
  /** Gelembung omongan astronot pelajar: mengajak (dua kalimat berurutan), lalu pamit saat melesat. */
  ucapan: {
    ajak: `Yuk bergabung bersama ${B},`,
    tanya: "untuk mendampingi siswa menjadi lebih terarah",
    pergi: "Ayooo, berangkat!",
  },
  /** Pita berjalan di bawah hero. */
  pita: ["Profil siswa", "Tes minat bakat", "Nilai rapor", "Rekomendasi jurusan", "Action Plan", "Catatan Guru BK", "Pantau satu angkatan", "Kolaborasi wali kelas"],
} as const;

export const SEKOLAH_PERAN = {
  kicker: "Untuk siapa",
  title: `Satu ${B} untuk semua yang mendampingi siswa`,
  subtitle: "Pilih peranmu untuk melihat apa yang bisa dilakukan di sana.",
  tabsLabel: "Pilih peran",
  link: "Tanya tim kami",
  cards: [
    {
      kicker: "Untuk Siswa",
      title: "Bantu siswa mengenali arahnya sendiri.",
      avatar: "siswa",
      tone: "green",
      points: [
        "Mengenali minat dan potensi diri",
        "Melihat profil dirinya secara lebih utuh",
        "Mengeksplorasi pilihan pendidikan",
        "Memahami alasan di balik rekomendasi",
        "Menentukan langkah yang perlu dipersiapkan",
        "Membangun kepercayaan diri melalui refleksi",
      ],
    },
    {
      kicker: "Untuk Guru BK",
      title: "Pendampingan dimulai dari memahami siswa.",
      avatar: "guru",
      tone: "orange",
      points: [
        "Melihat profil dan insight siswa",
        "Memahami minat, potensi, akademik, dan prestasi",
        "Mendukung eksplorasi pilihan pendidikan siswa",
        "Memberikan catatan atau arahan",
        "Memahami alasan di balik rekomendasi siswa",
        "Memantau perkembangan Action Plan siswa",
      ],
    },
    {
      kicker: "Untuk Wali Kelas",
      title: "Ikuti perkembangan siswa di kelasmu.",
      avatar: "wali",
      tone: "green",
      points: [
        "Melihat informasi siswa sesuai akses",
        "Memahami perkembangan siswa",
        "Mendukung komunikasi dengan Guru BK",
        "Membantu siswa tetap fokus pada langkah yang telah direncanakan",
        "Memfasilitasi kolaborasi antara orang tua dan guru",
        "Memberikan umpan balik yang membangun",
      ],
    },
  ],
} as const;

/**
 * Fitur untuk sekolah dengan contoh tampilan (gaya situs belajar). Nama dan angka di
 * kartu contoh hanya ilustrasi dan selalu diberi label "Contoh tampilan".
 */
export const SEKOLAH_FITUR = {
  titleLead: "Semua yang dibutuhkan sekolah,",
  titleAccent: "dalam satu tempat",
  subtitle: "Guru BK dan wali kelas bekerja dari data yang sama, jadi pendampingan tidak perlu mulai dari nol.",
  pantau: {
    kicker: "Dashboard Guru BK",
    titleAccent: "Pantau satu angkatan",
    title: "tanpa rekap manual",
    body: "Kelengkapan profil, hasil tes, dan pilihan jurusan setiap siswa terlihat dari satu halaman. Siswa yang perlu didampingi lebih dulu langsung ketahuan.",
    kartu: "Kelas XII IPA 1",
    lengkap: (n: number, total: number) => `${n} dari ${total} profil lengkap`,
    total: 32,
    selesai: 24,
    siswa: [
      { nama: "Alya P.", status: "Profil lengkap", tone: "hijau" },
      { nama: "Bima S.", status: "Tes minat belum", tone: "kuning" },
      { nama: "Citra R.", status: "Rapor belum diisi", tone: "merah" },
    ],
  },
  insight: {
    kicker: "Insight siswa",
    titleAccent: "Kenali minatnya",
    title: "sebelum memberi arahan",
    body: "Hasil tes minat bakat dirangkum jadi profil yang mudah dibaca, lengkap dengan jurusan yang cocok dan alasannya.",
    kartu: "Profil minat siswa",
    minat: [
      { label: "Investigatif", nilai: 82 },
      { label: "Realistis", nilai: 64 },
      { label: "Sosial", nilai: 48 },
    ],
    cocokLabel: "Jurusan yang cocok",
    cocok: ["Teknik Informatika", "Statistika", "Farmasi"],
  },
  wali: {
    kicker: "Wali Kelas",
    titleAccent: "Nilai rapor masuk",
    title: "lewat satu file",
    body: "Wali kelas cukup mengunggah file Excel atau CSV. Nilai satu kelas langsung terbaca dan bisa dicek dulu sebelum disimpan.",
    kartu: "Impor nilai rapor",
    file: "nilai-xii-ipa1.xlsx",
    baris: [
      { teks: "32 siswa terbaca", ok: true },
      { teks: "Semester 1–5 lengkap", ok: true },
      { teks: "2 baris perlu dicek", ok: false },
    ],
    tombol: "Simpan nilai",
  },
  rencana: {
    kicker: "Action Plan",
    titleAccent: "Langkah siswa",
    title: "terpantau setiap minggu",
    body: "Siswa menyusun rencana persiapannya sendiri. Guru BK bisa melihat siapa yang konsisten dan siapa yang butuh disapa.",
    kartu: "Progres minggu ini",
    siswa: [
      { nama: "Alya P.", persen: 90 },
      { nama: "Bima S.", persen: 55 },
      { nama: "Citra R.", persen: 20 },
    ],
  },
} as const;

export const SEKOLAH_MANFAAT = {
  kicker: "Manfaat untuk sekolah",
  subtitle: "Pendampingan yang biasanya tersebar di banyak catatan kini punya satu arah yang sama.",
  titleLead: "Apa yang Didapat ",
  titleAccent: "Sekolah?",
  cards: [
    { icon: "personal", title: "Personal", body: "Pendampingan dapat melihat kondisi dan kebutuhan setiap siswa." },
    { icon: "terintegrasi", title: "Terintegrasi", body: "Informasi akademik, prestasi, minat dan bakat, serta refleksi dapat dilihat dalam konteks yang lebih utuh." },
    { icon: "terarah", title: "Terarah", body: "Siswa tidak hanya mengetahui pilihannya, tetapi juga memahami langkah berikutnya." },
    { icon: "terukur", title: "Terukur", body: "Perkembangan siswa dan aktivitas perencanaan dapat dipantau sesuai kebutuhan sekolah." },
  ],
} as const;

export const SEKOLAH_LANGKAH = {
  kicker: "Cara kerjanya",
  titleLead: "Dari bergabung sampai",
  titleAccent: "mendampingi",
  subtitle: "Lima langkah sederhana supaya pendampingan di sekolahmu berjalan dengan arah yang jelas.",
  steps: [
    { ikon: "sekolah", kicker: "Bergabung", titleAccent: "Sekolah", title: "bergabung", body: `Sekolah menghubungi tim ${B} dan menentukan kebutuhan penerapannya.` },
    { ikon: "pensil", kicker: "Mengisi profil", titleAccent: "Siswa", title: "mengisi profil", body: "Siswa melengkapi informasi akademik, prestasi, minat dan bakat, serta refleksi diri." },
    { ikon: "bohlam", kicker: "Memetakan", titleAccent: B, title: "membantu memetakan", body: "Informasi siswa dirangkum menjadi profil dan insight yang dapat digunakan untuk eksplorasi pendidikan." },
    { ikon: "topi", kicker: "Menentukan langkah", titleAccent: "Siswa", title: "menentukan langkah", body: "Siswa mengeksplorasi pilihan pendidikan dan membuat Action Plan." },
    { ikon: "buku", kicker: "Mendampingi", titleAccent: "Sekolah", title: "mendampingi", body: "Guru BK dan Wali Kelas dapat mendukung perjalanan siswa sesuai peran dan akses masing-masing." },
  ],
} as const;

export const SEKOLAH_CTA = {
  titleTop: "Ready to find your",
  titleLead: "orbit, ",
  titleAccent: `${BRAND.audience}?`,
  body: `Siap menghadirkan pendampingan pendidikan yang lebih terarah? Bersama ${B}, bantu setiap siswa mengenali potensinya, menemukan arah pendidikan yang sesuai, dan mengambil langkah untuk mencapainya.`,
  cta: `Hadirkan ${B} di Sekolahmu`,
};
