// Teks Eksplor Jurusan/Kampus versi daya tampung (referensi tampilan: analitica.id/tools/daya-tampung).
// Angka diambil dari spreadsheet tim "Data Univ Orbidu" (daya tampung SNBP 2026).

const nf = new Intl.NumberFormat("id-ID");
/** Angka dengan titik ribuan, mis. 189.109. */
export const angka = (n: number) => nf.format(n);

/** Sumber data yang selalu disebut di dekat angka daya tampung. */
export const SUMBER_DAYA_TAMPUNG = "Daya tampung SNBP 2026 dari data SNPMB yang dihimpun tim.";

/** Hero bersama /jurusan dan /kampus, dengan tab untuk pindah cara mencari. */
/** Tombol panah baris kartu yang bisa digeser. */
export const SCROLL_ROW = { prev: "Geser ke kiri", next: "Geser ke kanan" };

export const EKSPLOR_HERO = {
  tabs: { label: "Cara menelusuri", jurusan: "Telusuri Jurusan", kampus: "Telusuri Kampus" },
  jurusan: {
    titleTop: "Eksplor",
    titleAccent: "Jurusan",
    subtitle: "Kenali jurusan yang bikin kamu penasaran, dari apa yang dipelajari sampai kampus mana saja yang membukanya.",
    searchLabel: "Cari jurusan atau program studi",
    searchPlaceholder: "Cari jurusan atau prodi...",
  },
  kampus: {
    titleTop: "Eksplor",
    titleAccent: "Kampus",
    subtitle: "Jelajahi kampus negeri, swasta, sekolah kedinasan, sampai luar negeri, lengkap dengan program studinya.",
    searchLabel: "Cari kampus",
    searchPlaceholder: "Cari kampus, kota, atau negara...",
  },
  clearSearch: "Hapus pencarian",
  /** Label kecil di atas judul hero. */
  eyebrow: "Peta jurusan dan kampus impianmu",
  /** Angka ringkas di hero. */
  stats: {
    kampus: "Kampus terdata",
    prodi: "Program studi",
    negara: "Negara tujuan",
  },
};

/** Pilihan bidang di /jurusan (pengganti chip filter lama). */
export const BIDANG_PICKER = {
  titleLead: "Mau jelajah",
  titleAccent: "bidang apa?",
  subtitle: "Pilih satu bidang untuk menyaring jurusan di bawah.",
  label: "Filter bidang",
  all: "Semua bidang",
  count: (n: number) => `${n} jurusan`,
};

/** Kartu jurusan di /jurusan: jangkauan PTN dari data daya tampung. */
export const JURUSAN_REACH = {
  label: (kampus: number) => `Dibuka di ${kampus} PTN`,
  none: "Belum ada data PTN",
};

/** Bagian "Cari lewat program studi" di /jurusan. */
export const PRODI_LIST = {
  kicker: "Daya Tampung SNBP 2026",
  title: "Cari lewat program studi",
  subtitle: "Semua prodi PTN dikelompokkan per nama. Pilih satu untuk melihat kampus yang membukanya dan jumlah kursinya.",
  jenjangLabel: "Jenjang",
  allJenjang: "Semua",
  count: (n: number) => `${angka(n)} prodi`,
  kampus: (n: number) => `${n} PTN`,
  kursi: (n: number) => `${angka(n)} kursi`,
  more: "Tampilkan lebih banyak",
  emptyTitle: "Program studi tidak ditemukan",
  emptyBody: "Coba kata kunci lain atau pilih jenjang yang berbeda.",
  loading: "Memuat data daya tampung...",
};

/** /kampus */
export const KAMPUS_LIST = {
  pageTitle: "Eksplor Kampus",
  jenisLabel: "Jenis kampus",
  jenisTitleLead: "Pilih jenis",
  jenisTitleAccent: "kampus impianmu",
  /** Jenis yang terpilih saat halaman pertama dibuka. */
  jenisAwal: "PTN Akademik",
  jenisHint: {
    "PTN Akademik": "Universitas & institut negeri",
    "PTN Vokasi": "Politeknik negeri",
    PTKIN: "Kampus Islam negeri",
    PTS: "Universitas & institut swasta",
    Kedinasan: "Sekolah di bawah kementerian",
    "Luar Negeri": "Kampus top dunia",
  } as Record<string, string>,
  provinsiLabel: "Provinsi",
  allProvinsi: "Semua provinsi",
  negaraLabel: "Negara",
  allNegara: "Semua negara",
  resultCount: (n: number) => `${angka(n)} kampus`,
  /** Isi satu halaman daftar kampus. */
  perHalaman: 16,
  halamanLabel: "Halaman daftar kampus",
  halamanSebelumnya: "Halaman sebelumnya",
  halamanBerikutnya: "Halaman berikutnya",
  keHalaman: (n: number) => `Halaman ${n}`,
  rentang: (dari: number, sampai: number, total: number) => `Menampilkan ${angka(dari)}-${angka(sampai)} dari ${angka(total)} kampus`,
  prodi: (n: number) => `${angka(n)} prodi`,
  prodiNone: "Daftar prodi menyusul",
  kursi: (n: number) => `${angka(n)} kursi SNBP`,
  akreditasi: "Akreditasi",
  peringkat: (n: number) => `Peringkat dunia #${n}`,
  dataNote: "Data PTS dalam tahap awal (125 kampus terakreditasi Unggul). Daftar prodi kampus luar negeri baru tersedia untuk 50 kampus top Asia.",
  emptyTitle: "Kampus tidak ditemukan",
  emptyBody: "Coba kata kunci lain atau ubah filter jenis dan provinsi.",
  reset: "Hapus pencarian dan filter",
  loading: "Memuat daftar kampus...",
};

/** /kampus/:slug */
export const KAMPUS_DETAIL = {
  breadcrumb: "Eksplor Kampus",
  back: "Kembali ke daftar kampus",
  summary: (nama: string, provinsi: string, prodi: number, kursi: number) =>
    `${nama} di ${provinsi} membuka ${prodi} program studi lewat SNBP 2026 dengan total ${angka(kursi)} kursi.`,
  summaryPts: (nama: string, provinsi: string, prodi: number) => `${nama} adalah kampus swasta di ${provinsi} dengan ${prodi} program studi.`,
  summaryDinas: (nama: string, instansi: string, lokasi: string, prodi: number) =>
    `${nama} adalah sekolah kedinasan di bawah ${instansi}, berlokasi di ${lokasi}, dengan ${prodi} program studi. Lulusannya umumnya disiapkan untuk bekerja di instansi tersebut.`,
  summaryLuar: (nama: string, negara: string, peringkat: number | null) =>
    `${nama} berada di ${negara}${peringkat ? ` dan menempati peringkat dunia #${peringkat}` : ""}. Cek syarat masuk dan beasiswanya langsung di situs resminya.`,
  stats: {
    prodi: "Program studi",
    kursi: "Kursi SNBP 2026",
    akreditasi: "Akreditasi",
    jenis: "Jenis kampus",
    peringkat: "Peringkat dunia",
    negara: "Negara",
    instansi: "Instansi pembina",
    lokasi: "Provinsi",
  },
  website: "Situs PMB",
  websiteResmi: "Situs resmi",
  tableTitle: "Program studi dan daya tampung",
  tableTitlePlain: "Program studi",
  tableNote: "Diurutkan dari daya tampung terbesar.",
  tableNotePts: "Daya tampung kampus swasta tidak diumumkan lewat SNPMB, jadi cek langsung di situs PMB kampusnya.",
  tableNoteDinas: "Kuota sekolah kedinasan berubah tiap tahun dan diumumkan lewat SSCASN atau situs instansinya.",
  tableNoteLuar: "Nama prodi diterjemahkan ke Bahasa Indonesia; nama aslinya ada di bawahnya.",
  noProdiTitle: "Daftar prodi belum tersedia",
  noProdiBody: "Kami baru mendata program studi untuk sebagian kampus luar negeri. Sementara itu, cek daftar lengkapnya di situs resmi kampus.",
  prospek: "Prospek karier",
  bidang: "Bidang",
  searchLabel: "Cari program studi",
  searchPlaceholder: "Cari prodi di kampus ini...",
  allJenjang: "Semua jenjang",
  emptyFiltered: "Tidak ada prodi yang cocok dengan pencarian ini.",
  notFoundTitle: "Kampus tidak ditemukan",
  notFoundBody: "Kampus yang kamu cari tidak ada atau alamatnya sudah berubah.",
  loading: "Memuat data kampus...",
};

/** /jurusan/prodi/:kunci */
export const PRODI_DETAIL = {
  breadcrumb: "Eksplor Jurusan",
  back: "Kembali ke Eksplor Jurusan",
  title: (nama: string) => nama,
  summary: (nama: string, jenjang: string, kampus: number) =>
    `Kenali apa yang dipelajari di ${nama} jenjang ${jenjang}, prospek kerjanya, dan ${kampus} kampus negeri yang membukanya.`,
  stats: { kampus: "PTN membuka", kursi: "Total kursi SNBP 2026", jenjang: "Jenjang" },
  kenali: (nama: string) => `Kenali jurusan ${nama}`,
  rumpun: (r: string) => `Rumpun ${r}`,
  perkiraan: "Gambaran umum, bisa berbeda di tiap kampus. Cek kurikulum lengkapnya di situs kampus incaranmu.",
  about: "Tentang prodi ini",
  topics: "Yang akan kamu pelajari",
  careers: "Prospek kerja",
  subjects: "Mapel pendukung di SMA",
  cocok: "Cocok untuk kamu yang...",
  jalur: "Jalur masuk PTN",
  jalurList: ["SNBP (nilai rapor)", "SNBT (tes)", "Seleksi Mandiri kampus"],
  tableTitle: "Kampus yang membuka prodi ini",
  tableSubtitle: (top: string) => `Diurutkan dari daya tampung SNBP 2026 terbesar. Kursi terbanyak ada di ${top}.`,
  notFoundTitle: "Program studi tidak ditemukan",
  notFoundBody: "Program studi yang kamu cari tidak ada atau alamatnya sudah berubah.",
  loading: "Memuat data program studi...",
};

/** Tabel daya tampung (dipakai halaman prodi, detail jurusan, dan detail kampus). */
export const DAYA_TAMPUNG_TABLE = {
  kampus: "Kampus",
  prodi: "Program studi",
  namaDiKampus: "Nama prodi di kampus",
  jenjang: "Jenjang",
  dayaTampung: "Daya tampung SNBP 2026",
  dayaTampungShort: "Kursi",
  portofolio: (jenis: string) => `Portofolio ${jenis}`,
  provinsiLabel: "Provinsi",
  allProvinsi: "Semua provinsi",
  showAll: (n: number) => `Tampilkan semua (${n})`,
  showLess: "Tampilkan lebih sedikit",
  /** Satu kampus bisa membuka prodi yang sama di beberapa lokasi, jadi baris ≠ kampus. */
  count: (prodi: number, kampus: number) => (prodi === kampus ? `${kampus} kampus` : `${prodi} prodi di ${kampus} kampus`),
  emptyFiltered: "Tidak ada kampus yang cocok dengan filter ini.",
};

/** Bagian "Kampus yang membuka jurusan ini" di /jurusan/:slug. */
export const JURUSAN_KAMPUS = {
  title: "Kampus negeri yang membuka jurusan ini",
  summary: (kampus: number, kursi: number) => `Dibuka di ${kampus} PTN dengan total ${angka(kursi)} kursi SNBP 2026.`,
  none: "Belum ada data PTN yang membuka jurusan ini. Data sekolah kedinasan, PTS, dan kampus luar negeri segera menyusul.",
  loading: "Mencari kampus...",
};
