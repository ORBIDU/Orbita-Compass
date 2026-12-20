import type { Career } from "@/types/jurusan";

// Sementara, dipakai juga di mode backend sampai endpoint profil prodi (API_CONTRACT 20.3b) ada.
//
// CONTOH DATA (perkiraan). Gambaran umum program studi per rumpun ilmu, dipakai di
// /jurusan/prodi/:kunci untuk prodi yang belum punya halaman di katalog jurusan.
// Isinya umum untuk satu rumpun, jadi selalu diberi label "gambaran umum" di halaman.
// Prodi yang cocok dengan katalog jurusan memakai isi katalognya (lebih spesifik).

export interface ProdiProfil {
  /** Kunci rumpun, mis. "komputer". */
  key: string;
  /** Nama rumpun untuk label, mis. "Komputer & Teknologi Informasi". */
  rumpun: string;
  /** Paragraf "Tentang prodi ini". {nama} diganti nama prodi. */
  about: string[];
  topics: string[];
  careers: Career[];
  supportingSubjects: string[];
  /** "Cocok untuk kamu yang..." */
  cocok: string[];
  /** Slug jurusan katalog yang fotonya dipinjam sebagai sampul. */
  foto: string;
}

const c = (title: string, description: string, icon?: Career["icon"]): Career => ({ title, description, icon });

interface Aturan extends ProdiProfil {
  cocokNama: RegExp;
}

/** Urutan penting: aturan pertama yang cocok dipakai. */
const ATURAN: Aturan[] = [
  {
    key: "kedokteran",
    cocokNama: /^(pendidikan )?(dokter|kedokteran)( gigi| hewan)?$|pendidikan dokter|kedokteran/i,
    rumpun: "Kedokteran",
    about: [
      "{nama} menyiapkan kamu menjadi dokter yang memahami tubuh, penyakit, dan cara menanganinya. Kuliahnya terbagi dua: tahap sarjana di kampus dan laboratorium, lalu tahap profesi (koas) di rumah sakit.",
      "Waktu belajarnya panjang dan padat, tetapi lulusannya sangat dibutuhkan, terutama di daerah yang masih kekurangan tenaga medis.",
    ],
    topics: ["Anatomi", "Fisiologi", "Biokimia", "Farmakologi", "Patologi", "Keterampilan Klinis", "Kepaniteraan Klinik (Koas)"],
    careers: [
      c("Dokter Umum", "Melayani pasien di puskesmas, klinik, atau rumah sakit", "user"),
      c("Dokter Spesialis", "Melanjutkan pendidikan spesialis", "sparkles"),
      c("Peneliti Kesehatan", "Mengembangkan pengobatan baru", "chart"),
      c("Dokter Perusahaan", "Menjaga kesehatan karyawan", "briefcase"),
      c("Pejabat Kesehatan Publik", "Mengatur program kesehatan masyarakat", "shield"),
    ],
    supportingSubjects: ["Biologi", "Kimia", "Fisika", "Matematika"],
    cocok: ["Tahan belajar dalam waktu lama", "Peduli dan tenang saat menolong orang", "Teliti dan disiplin"],
    foto: "kedokteran",
  },
  {
    key: "pendidikan",
    cocokNama: /pendidikan|pgsd|pg ?paud|guru|bimbingan (dan )?konseling|tadris|keguruan|tarbiyah/i,
    rumpun: "Pendidikan & Keguruan",
    about: [
      "{nama} menyiapkan kamu menjadi pendidik yang menguasai materi sekaligus cara mengajarkannya. Selain ilmu bidangnya, kamu belajar psikologi perkembangan siswa, merancang pembelajaran, dan menilai hasil belajar.",
      "Sebagian besar kuliah diisi praktik mengajar, mulai dari microteaching di kelas sendiri sampai Pengenalan Lapangan Persekolahan (PLP) di sekolah sungguhan.",
    ],
    topics: ["Psikologi Pendidikan", "Perencanaan Pembelajaran", "Evaluasi Hasil Belajar", "Media dan Teknologi Pembelajaran", "Kurikulum", "Microteaching", "Praktik Lapangan di Sekolah"],
    careers: [
      c("Guru", "Mengajar di sekolah negeri atau swasta", "user"),
      c("Tutor dan Pengajar Bimbel", "Membimbing siswa di luar kelas", "sparkles"),
      c("Pengembang Kurikulum", "Menyusun materi dan bahan ajar", "briefcase"),
      c("Edutech Content Creator", "Membuat konten belajar digital", "monitor"),
      c("Konsultan Pendidikan", "Membantu sekolah dan lembaga kursus", "chart"),
    ],
    supportingSubjects: ["Bahasa Indonesia", "Mapel sesuai bidang yang diajarkan", "Bahasa Inggris"],
    cocok: ["Senang menjelaskan sesuatu ke teman", "Sabar menghadapi orang dengan kemampuan berbeda", "Ingin pekerjaan yang berdampak langsung"],
    foto: "pendidikan-matematika",
  },
  {
    key: "islam",
    cocokNama: /syariah|syari'?ah|islam|qur'?an|dakwah|ushuluddin|tafsir|hadis|hadits|zakat|wakaf|haji|akidah|aqidah|falak|ahwal|tasawuf|ilmu agama|perbandingan mazhab|bahasa arab|sejarah peradaban/i,
    rumpun: "Studi Islam",
    about: [
      "{nama} mendalami ajaran dan pemikiran Islam secara ilmiah, lalu menghubungkannya dengan kehidupan masyarakat saat ini. Kamu membaca sumber klasik, mempelajari metodologinya, dan berlatih menerapkannya di bidang profesi.",
      "Prodi ini banyak ditemui di PTKIN (UIN, IAIN) dan sering dilengkapi program bahasa Arab dan praktik lapangan di lembaga keagamaan, keuangan syariah, atau pengadilan agama.",
    ],
    topics: ["Studi Al-Qur'an dan Hadis", "Ushul Fiqh", "Bahasa Arab", "Sejarah Peradaban Islam", "Metodologi Studi Islam", "Praktik Profesi"],
    careers: [
      c("Penyuluh Agama", "Membina dan mendampingi masyarakat", "user"),
      c("Analis Keuangan Syariah", "Bekerja di bank dan lembaga syariah", "chart"),
      c("Peneliti dan Akademisi", "Mengkaji pemikiran Islam", "sparkles"),
      c("Konsultan Syariah", "Memastikan produk sesuai prinsip syariah", "shield"),
      c("ASN Kementerian Agama", "Mengelola layanan keagamaan", "briefcase"),
    ],
    supportingSubjects: ["Pendidikan Agama Islam", "Bahasa Arab", "Bahasa Indonesia"],
    cocok: ["Tertarik mendalami agama secara ilmiah", "Senang membaca dan berdiskusi", "Ingin berkontribusi di masyarakat"],
    foto: "sosiologi",
  },
  {
    key: "kesehatan",
    cocokNama: /keperawatan|kebidanan|gizi|farmasi|kesehatan|fisioterapi|analis|laboratorium medis|teknologi laboratorium|radiologi|radiodiagnostik|rekam medis|okupasi|terapi wicara|optometri|sanitasi|anestesi|perawat|bidan|promosi kesehatan|epidemiologi|elektromedis|ortotik|akupunktur|jamu|herbal|toksikologi/i,
    rumpun: "Kesehatan",
    about: [
      "{nama} termasuk rumpun ilmu kesehatan: kamu belajar ilmu dasar tubuh manusia, lalu keahlian khusus untuk menjaga, memeriksa, atau memulihkan kesehatan orang.",
      "Porsi praktiknya besar, dari laboratorium kampus sampai praktik klinik di rumah sakit, puskesmas, atau komunitas. Banyak lulusannya perlu uji kompetensi dan surat tanda registrasi sebelum bekerja.",
    ],
    topics: ["Anatomi dan Fisiologi", "Biokimia", "Ilmu Kesehatan Masyarakat", "Etika Profesi Kesehatan", "Praktik Laboratorium", "Praktik Klinik atau Lapangan"],
    careers: [
      c("Tenaga Kesehatan", "Bekerja di rumah sakit, klinik, atau puskesmas", "user"),
      c("Petugas Kesehatan Masyarakat", "Menjalankan program kesehatan daerah", "shield"),
      c("Industri Kesehatan", "Farmasi, alat kesehatan, atau pangan", "briefcase"),
      c("Peneliti", "Meneliti di laboratorium dan lembaga riset", "chart"),
      c("Wirausaha Kesehatan", "Membuka praktik atau layanan mandiri", "sparkles"),
    ],
    supportingSubjects: ["Biologi", "Kimia", "Matematika"],
    cocok: ["Senang menolong orang", "Teliti dan rapi", "Tidak takut lingkungan rumah sakit"],
    foto: "keperawatan",
  },
  {
    key: "komputer",
    cocokNama: /informatika|komputer|sistem informasi|teknologi informasi|perangkat lunak|data|siber|cyber|kecerdasan|rekayasa sistem|multimedia|jaringan|digital|internet|game|animasi|robot|mekatronika|telekomunikasi|kriptograf|sandi/i,
    rumpun: "Komputer & Teknologi Informasi",
    about: [
      "{nama} mempelajari bagaimana teknologi digital dirancang, dibangun, dan dipakai untuk memecahkan masalah. Kamu akan banyak berlatih logika, pemrograman, dan merancang sistem.",
      "Kuliahnya diisi tugas proyek dan praktikum. Portofolio proyekmu sering sama pentingnya dengan nilai saat melamar kerja.",
    ],
    topics: ["Algoritma dan Pemrograman", "Basis Data", "Jaringan Komputer", "Rekayasa Perangkat Lunak", "Analisis Data", "Keamanan Informasi"],
    careers: [
      c("Software Engineer", "Membangun aplikasi web dan mobile", "code"),
      c("Data Analyst", "Mengolah data jadi keputusan", "chart"),
      c("Network Engineer", "Mengelola jaringan dan server", "monitor"),
      c("IT Security", "Melindungi sistem dari serangan", "shield"),
      c("IT Consultant", "Membantu bisnis memilih teknologi", "user"),
    ],
    supportingSubjects: ["Matematika", "Informatika", "Bahasa Inggris"],
    cocok: ["Senang memecahkan teka-teki", "Penasaran cara kerja aplikasi", "Sabar mencoba lagi saat gagal"],
    foto: "informatika",
  },
  {
    key: "sipil",
    cocokNama: /sipil|arsitektur|perencanaan wilayah|planologi|tata kota|geodesi|geomatika|konstruksi|bangunan|survei|pemetaan|lingkungan|infrastruktur|irigasi|jalan dan jembatan|perumahan|interior/i,
    rumpun: "Teknik Sipil & Lingkungan Binaan",
    about: [
      "{nama} berkaitan dengan merancang dan membangun ruang tempat manusia hidup: gedung, jalan, jembatan, kota, sampai pengelolaan lingkungannya.",
      "Kamu belajar menghitung, menggambar teknik, memakai perangkat lunak desain, dan turun langsung ke lapangan lewat kerja praktik di proyek.",
    ],
    topics: ["Matematika Teknik", "Menggambar Teknik", "Mekanika dan Struktur", "Manajemen Proyek", "Perencanaan Ruang", "Kerja Praktik Lapangan"],
    careers: [
      c("Perencana dan Perancang", "Merancang bangunan atau kawasan", "monitor"),
      c("Pengawas Proyek", "Memastikan proyek sesuai rencana", "shield"),
      c("Konsultan Teknik", "Memberi kajian teknis ke klien", "user"),
      c("ASN Pekerjaan Umum", "Mengelola infrastruktur daerah", "briefcase"),
      c("Estimator Biaya", "Menghitung kebutuhan dan anggaran proyek", "chart"),
    ],
    supportingSubjects: ["Matematika", "Fisika", "Geografi"],
    cocok: ["Suka menggambar dan merancang", "Kuat berhitung", "Tidak keberatan kerja di lapangan"],
    foto: "teknik-sipil",
  },
  {
    key: "teknik",
    cocokNama: /teknik|teknologi|rekayasa|mesin|elektro|listrik|industri|kimia|metalurgi|material|pertambangan|perminyakan|geologi|nuklir|otomotif|manufaktur|energi|instrumentasi|perkapalan|kelautan|penerbangan|dirgantara|aeronautika|nautika|pelayaran|permesinan|transportasi|logistik|perawatan|fisika teknik|pangan|bioproses|tekstil|polimer|minyak|migas/i,
    rumpun: "Teknik & Rekayasa",
    about: [
      "{nama} memakai matematika dan sains untuk merancang, membuat, dan merawat mesin, sistem, atau proses produksi yang dipakai sehari-hari.",
      "Selain teori, kamu akan banyak praktikum di bengkel atau laboratorium, dan biasanya magang di industri sebelum lulus.",
    ],
    topics: ["Kalkulus dan Fisika Dasar", "Menggambar Teknik", "Termodinamika", "Material Teknik", "Sistem Kendali", "Praktikum dan Kerja Praktik Industri"],
    careers: [
      c("Engineer", "Merancang dan mengembangkan sistem", "code"),
      c("Teknisi dan Supervisor Produksi", "Menjaga proses produksi berjalan", "briefcase"),
      c("Quality Control", "Memastikan mutu produk", "shield"),
      c("Peneliti dan Pengembang", "Membuat teknologi baru", "sparkles"),
      c("Konsultan Teknik", "Memberi solusi teknis ke perusahaan", "user"),
    ],
    supportingSubjects: ["Matematika", "Fisika", "Kimia"],
    cocok: ["Penasaran cara kerja mesin", "Suka hitung-hitungan", "Senang praktik langsung"],
    foto: "teknik-mesin",
  },
  {
    key: "pertanian",
    cocokNama: /pertanian|agro|agri|tanaman|tanah|hortikultura|perkebunan|kehutanan|hutan|peternakan|ternak|perikanan|ikan|kelautan|budidaya|akuakultur|hama|penyuluhan|veteriner|hewan|benih|pakan|kayu|sumberdaya perairan|sumber daya perairan|ilmu kelautan|pemanfaatan sumber/i,
    rumpun: "Pertanian, Peternakan & Perikanan",
    about: [
      "{nama} mempelajari cara menghasilkan pangan dan sumber daya hayati secara produktif dan berkelanjutan, dari lahan, kandang, sampai perairan.",
      "Kuliahnya memadukan sains (biologi, kimia, tanah) dengan praktik di kebun percobaan, peternakan, atau kolam, serta pengetahuan bisnis untuk mengolah hasilnya.",
    ],
    topics: ["Biologi dan Kimia Dasar", "Ilmu Tanah atau Perairan", "Budidaya dan Pemuliaan", "Teknologi Pascapanen", "Ekonomi dan Bisnis Pertanian", "Praktik Lapangan"],
    careers: [
      c("Agronom atau Ahli Budidaya", "Meningkatkan hasil panen dan ternak", "sparkles"),
      c("Penyuluh", "Mendampingi petani, peternak, nelayan", "user"),
      c("Quality Control Pangan", "Menjaga mutu hasil produksi", "shield"),
      c("Wirausaha Agribisnis", "Membangun usaha pangan sendiri", "briefcase"),
      c("Peneliti", "Mengembangkan varietas dan teknologi baru", "chart"),
    ],
    supportingSubjects: ["Biologi", "Kimia", "Geografi"],
    cocok: ["Peduli pada pangan dan alam", "Tidak takut kotor di lapangan", "Tertarik membangun usaha"],
    foto: "agroteknologi",
  },
  {
    key: "mipa",
    cocokNama: /matematika|fisika|kimia|biologi|statistik|aktuaria|geografi|geofisika|meteorologi|astronomi|oseanografi|bioteknologi|mikrobiologi|biokimia|sains|ilmu pengetahuan alam|farmakologi/i,
    rumpun: "Matematika & Ilmu Pengetahuan Alam",
    about: [
      "{nama} mendalami ilmu dasar yang menjadi fondasi banyak teknologi. Kamu belajar bagaimana alam bekerja, membuktikannya lewat eksperimen atau perhitungan, lalu menuliskannya secara ilmiah.",
      "Lulusannya fleksibel: bisa menjadi peneliti, bekerja di industri yang butuh analisis kuat, atau melanjutkan ke bidang terapan.",
    ],
    topics: ["Kalkulus", "Metode Statistika", "Pemrograman Ilmiah", "Praktikum Laboratorium", "Metodologi Penelitian", "Penulisan Ilmiah"],
    careers: [
      c("Peneliti", "Bekerja di laboratorium atau lembaga riset", "sparkles"),
      c("Analis Data", "Mengolah data untuk perusahaan", "chart"),
      c("Analis Laboratorium", "Menguji sampel di industri", "shield"),
      c("Dosen atau Pendidik", "Mengajar dan meneliti", "user"),
      c("Konsultan", "Memberi kajian ilmiah ke instansi", "briefcase"),
    ],
    supportingSubjects: ["Matematika", "Fisika", "Kimia", "Biologi"],
    cocok: ["Senang bertanya 'kenapa'", "Teliti dan tekun", "Suka eksperimen"],
    foto: "pendidikan-biologi",
  },
  {
    key: "ekonomi",
    cocokNama: /ekonomi|manajemen|akuntansi|bisnis|keuangan|perbankan|pajak|perpajakan|niaga|pemasaran|kewirausahaan|kesekretariatan|asuransi|investasi|logistik bisnis|ritel|properti|koperasi|administrasi bisnis|komputerisasi akuntansi/i,
    rumpun: "Ekonomi & Bisnis",
    about: [
      "{nama} mempelajari bagaimana uang, sumber daya, dan organisasi dikelola supaya memberi hasil terbaik, baik di perusahaan, pemerintahan, maupun usaha sendiri.",
      "Kamu akan banyak bekerja dengan angka, studi kasus, dan presentasi. Magang di perusahaan atau lembaga keuangan biasanya jadi bagian kuliah.",
    ],
    topics: ["Pengantar Ekonomi", "Akuntansi Dasar", "Manajemen Keuangan", "Pemasaran", "Statistika Bisnis", "Studi Kasus dan Magang"],
    careers: [
      c("Staf Keuangan atau Akuntan", "Mengelola laporan keuangan", "chart"),
      c("Analis Bisnis", "Membantu perusahaan mengambil keputusan", "briefcase"),
      c("Marketing", "Memasarkan produk dan layanan", "sparkles"),
      c("Banker", "Bekerja di bank dan lembaga keuangan", "shield"),
      c("Wirausaha", "Membangun dan mengelola usaha sendiri", "user"),
    ],
    supportingSubjects: ["Ekonomi", "Matematika", "Bahasa Inggris"],
    cocok: ["Nyaman dengan angka", "Tertarik dunia bisnis", "Suka merencanakan"],
    foto: "manajemen",
  },
  {
    key: "hukum",
    cocokNama: /hukum|ilmu hukum|kenotariatan|kepolisian/i,
    rumpun: "Hukum",
    about: [
      "{nama} mempelajari aturan yang mengatur kehidupan bersama: bagaimana dibuat, ditafsirkan, dan ditegakkan, serta cara menyelesaikan sengketa dengan adil.",
      "Kuliahnya banyak membaca undang-undang dan putusan, berdiskusi kasus, dan berlatih beracara lewat peradilan semu (moot court).",
    ],
    topics: ["Pengantar Ilmu Hukum", "Hukum Perdata", "Hukum Pidana", "Hukum Tata Negara", "Hukum Bisnis", "Peradilan Semu"],
    careers: [
      c("Advokat", "Mendampingi klien di dalam dan luar pengadilan", "user"),
      c("Hakim atau Jaksa", "Menegakkan hukum di lembaga peradilan", "shield"),
      c("Notaris", "Membuat akta dan perjanjian", "briefcase"),
      c("Legal Officer", "Menangani urusan hukum perusahaan", "chart"),
      c("Konsultan Hukum", "Memberi nasihat hukum", "sparkles"),
    ],
    supportingSubjects: ["PPKn", "Bahasa Indonesia", "Sosiologi"],
    cocok: ["Suka membaca dan berdebat", "Peduli keadilan", "Teliti dengan detail kata"],
    foto: "ilmu-hukum",
  },
  {
    key: "psikologi",
    cocokNama: /psikologi/i,
    rumpun: "Psikologi",
    about: [
      "{nama} mempelajari pikiran dan perilaku manusia, dari perkembangan anak, cara belajar, sampai kesehatan mental dan perilaku di tempat kerja.",
      "Kamu belajar metode penelitian, statistik, observasi, dan wawancara. Untuk menjadi psikolog berpraktik, lulusan S1 melanjutkan ke program profesi.",
    ],
    topics: ["Psikologi Perkembangan", "Psikologi Sosial", "Psikologi Klinis", "Psikologi Industri dan Organisasi", "Statistika Psikologi", "Observasi dan Wawancara"],
    careers: [
      c("HR dan Rekrutmen", "Menyeleksi dan mengembangkan karyawan", "user"),
      c("Psikolog (lewat profesi)", "Memberi layanan konseling dan asesmen", "shield"),
      c("Konselor Sekolah", "Mendampingi siswa", "sparkles"),
      c("UX Researcher", "Meneliti perilaku pengguna produk", "monitor"),
      c("Peneliti Sosial", "Mengkaji perilaku masyarakat", "chart"),
    ],
    supportingSubjects: ["Biologi", "Sosiologi", "Matematika"],
    cocok: ["Penasaran dengan perilaku orang", "Pendengar yang baik", "Peka dan empatik"],
    foto: "psikologi",
  },
  {
    key: "bahasa",
    cocokNama: /sastra|bahasa|linguistik|penerjemah|studi|antropologi|sejarah|filsafat|arkeologi|perpustakaan|informasi dan perpustakaan|kearsipan/i,
    rumpun: "Bahasa & Humaniora",
    about: [
      "{nama} termasuk rumpun humaniora: kamu mempelajari bahasa, budaya, sejarah, atau pemikiran manusia lewat teks, karya, dan kehidupan masyarakat.",
      "Kuliahnya banyak membaca, menulis, menganalisis, dan berdiskusi. Kemampuan menulis dan berbahasa yang kuat menjadi bekal utama lulusannya.",
    ],
    topics: ["Pengantar Linguistik atau Kajian Budaya", "Membaca dan Menulis Akademik", "Teori dan Kritik", "Sejarah dan Kebudayaan", "Metode Penelitian Humaniora", "Penerjemahan"],
    careers: [
      c("Penulis dan Editor", "Menulis dan menyunting naskah", "sparkles"),
      c("Penerjemah", "Menerjemahkan dokumen dan karya", "user"),
      c("Jurnalis", "Menulis berita dan liputan", "monitor"),
      c("Peneliti Budaya", "Mengkaji bahasa dan masyarakat", "chart"),
      c("Content Writer", "Membuat konten untuk brand", "briefcase"),
    ],
    supportingSubjects: ["Bahasa Indonesia", "Bahasa Inggris", "Sejarah"],
    cocok: ["Suka membaca dan menulis", "Tertarik budaya dan bahasa lain", "Senang bercerita"],
    foto: "pendidikan-bahasa-inggris",
  },
  {
    key: "sosial",
    cocokNama: /komunikasi|jurnalistik|hubungan masyarakat|humas|politik|pemerintahan|administrasi|hubungan internasional|sosiologi|kesejahteraan sosial|sosial|kriminologi|kebijakan|publik|diplomasi|pembangunan|kependudukan|penyiaran|periklanan|public relation/i,
    rumpun: "Ilmu Sosial & Politik",
    about: [
      "{nama} mempelajari bagaimana masyarakat, lembaga, dan negara bekerja, serta bagaimana orang berkomunikasi dan mengambil keputusan bersama.",
      "Kamu belajar meneliti fenomena sosial, menulis kajian, dan mempresentasikannya. Organisasi kampus dan magang di instansi atau media sangat membantu kariermu.",
    ],
    topics: ["Pengantar Ilmu Sosial", "Teori Komunikasi atau Politik", "Metode Penelitian Sosial", "Kebijakan Publik", "Statistika Sosial", "Magang"],
    careers: [
      c("ASN atau Analis Kebijakan", "Merumuskan program pemerintah", "briefcase"),
      c("Public Relations", "Mengelola citra lembaga", "user"),
      c("Jurnalis dan Kreator Media", "Membuat liputan dan konten", "monitor"),
      c("Peneliti Sosial", "Mengkaji isu masyarakat", "chart"),
      c("Staf LSM atau Organisasi Internasional", "Menjalankan program sosial", "sparkles"),
    ],
    supportingSubjects: ["Sosiologi", "Bahasa Indonesia", "Bahasa Inggris"],
    cocok: ["Senang mengikuti isu terkini", "Aktif berorganisasi", "Pandai berbicara dan menulis"],
    foto: "ilmu-komunikasi",
  },
  {
    key: "seni",
    cocokNama: /seni|desain|dkv|musik|tari|teater|film|televisi|kriya|rupa|fotografi|karawitan|pedalangan|etnomusikologi|tata rias|busana|fashion|kecantikan|tata boga|kuliner|perfilman/i,
    rumpun: "Seni & Desain",
    about: [
      "{nama} mengasah kreativitas sekaligus keterampilan teknis untuk menghasilkan karya, baik untuk dinikmati, dipakai, maupun dijual.",
      "Kuliahnya didominasi studio dan proyek. Banyak kampus meminta portofolio saat seleksi, dan portofolio juga jadi senjata utama saat melamar kerja.",
    ],
    topics: ["Dasar Rupa atau Dasar Musik", "Sejarah Seni", "Studio Berkarya", "Teknologi dan Perangkat Kreatif", "Manajemen Produksi", "Pameran atau Pertunjukan"],
    careers: [
      c("Desainer atau Seniman", "Membuat karya untuk klien atau pameran", "sparkles"),
      c("Kreator Konten", "Membuat visual, video, atau musik", "monitor"),
      c("Art Director", "Memimpin arah kreatif proyek", "briefcase"),
      c("Pengajar Seni", "Mengajar di sekolah atau sanggar", "user"),
      c("Wirausaha Kreatif", "Membuka studio atau brand sendiri", "chart"),
    ],
    supportingSubjects: ["Seni Budaya", "Bahasa Inggris", "Informatika"],
    cocok: ["Senang berkarya", "Punya ide unik", "Tahan revisi dan kritik"],
    foto: "desain-komunikasi-visual",
  },
  {
    key: "pariwisata",
    cocokNama: /pariwisata|perhotelan|hotel|perjalanan|wisata|event|destinasi|hospitality|usaha jasa/i,
    rumpun: "Pariwisata & Perhotelan",
    about: [
      "{nama} menyiapkan kamu bekerja di industri layanan: hotel, perjalanan, acara, dan destinasi wisata yang menjadi andalan ekonomi Indonesia.",
      "Porsi praktiknya besar, mulai dari laboratorium perhotelan di kampus sampai magang di hotel, maskapai, atau agen perjalanan.",
    ],
    topics: ["Pengantar Pariwisata", "Pelayanan Prima", "Manajemen Perhotelan", "Perencanaan Perjalanan dan Acara", "Bahasa Asing", "Praktik Industri"],
    careers: [
      c("Staf dan Manajer Hotel", "Mengelola layanan tamu", "user"),
      c("Tour Planner", "Merancang paket perjalanan", "briefcase"),
      c("Event Organizer", "Mengatur acara dan konferensi", "sparkles"),
      c("Pengelola Destinasi", "Mengembangkan tempat wisata", "chart"),
      c("Wirausaha Wisata", "Membuka usaha jasa wisata", "monitor"),
    ],
    supportingSubjects: ["Bahasa Inggris", "Geografi", "Ekonomi"],
    cocok: ["Ramah dan suka bertemu orang", "Senang jalan-jalan", "Luwes menghadapi situasi baru"],
    foto: "bisnis-internasional",
  },
  {
    key: "olahraga",
    cocokNama: /olahraga|keolahragaan|kepelatihan|jasmani/i,
    rumpun: "Keolahragaan",
    about: [
      "{nama} mempelajari olahraga secara ilmiah: cara tubuh bergerak, melatih prestasi, menjaga kebugaran, dan mengelola kegiatan olahraga.",
      "Kuliahnya memadukan teori di kelas dengan praktik di lapangan. Beberapa kampus meminta portofolio prestasi olahraga saat seleksi.",
    ],
    topics: ["Anatomi dan Fisiologi Olahraga", "Teori Latihan", "Biomekanika", "Gizi Olahraga", "Manajemen Olahraga", "Praktik Cabang Olahraga"],
    careers: [
      c("Pelatih", "Melatih atlet dan tim", "user"),
      c("Instruktur Kebugaran", "Memandu latihan di pusat kebugaran", "sparkles"),
      c("Guru Olahraga", "Mengajar PJOK di sekolah", "briefcase"),
      c("Analis Performa", "Mengolah data latihan atlet", "chart"),
      c("Pengelola Event Olahraga", "Menyelenggarakan kompetisi", "monitor"),
    ],
    supportingSubjects: ["PJOK", "Biologi", "Fisika"],
    cocok: ["Aktif berolahraga", "Disiplin", "Senang memotivasi orang"],
    foto: "ilmu-gizi",
  },
];

const UMUM: ProdiProfil = {
  key: "umum",
  rumpun: "Gambaran umum",
  about: [
    "{nama} membekali kamu dengan dasar teori dan keterampilan praktis di bidangnya. Isi kuliah tiap kampus bisa berbeda, jadi cek kurikulumnya di situs resmi kampus incaranmu.",
    "Selain kuliah di kelas, kamu biasanya mengikuti praktikum, magang, dan menyusun tugas akhir.",
  ],
  topics: ["Mata kuliah dasar umum", "Teori dan konsep bidang", "Praktikum", "Metodologi Penelitian", "Magang", "Tugas Akhir"],
  careers: [
    c("Profesional di bidangnya", "Bekerja di perusahaan atau instansi terkait", "briefcase"),
    c("ASN", "Bekerja di instansi pemerintah", "shield"),
    c("Wirausaha", "Membangun usaha sendiri", "sparkles"),
    c("Peneliti atau Akademisi", "Melanjutkan studi dan meneliti", "chart"),
  ],
  supportingSubjects: ["Bahasa Indonesia", "Bahasa Inggris", "Matematika"],
  cocok: ["Tertarik mendalami bidang ini", "Mau belajar mandiri", "Siap praktik di lapangan"],
  foto: "manajemen",
};

/** Profil perkiraan untuk nama prodi, berdasarkan rumpun ilmunya. */
export function profilProdi(nama: string): ProdiProfil {
  const aturan = ATURAN.find((a) => a.cocokNama.test(nama));
  if (!aturan) return UMUM;
  const { cocokNama: _abaikan, ...profil } = aturan;
  return profil;
}
