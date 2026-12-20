/**
 * Nama prodi di data kampus (ptn.json/prodi.json) yang dihitung sebagai jurusan
 * di katalog (src/data/jurusan.ts). Nama ditulis tanpa keterangan lokasi kampus,
 * huruf besar-kecil tidak berpengaruh. Jurusan yang tidak ada di sini, atau yang
 * namanya tidak ditemukan, tampil "belum ada data PTN" (mis. jurusan kedinasan).
 *
 * Sementara, dipakai juga di mode backend sampai endpoint kampus (API_CONTRACT
 * bagian 20) bisa mencari prodi per jurusan.
 */
export const JURUSAN_PRODI: Record<string, string[]> = {
  informatika: ["Informatika", "Teknik Informatika"],
  "ilmu-komputer": ["Ilmu Komputer"],
  "sistem-informasi": ["Sistem Informasi"],
  "teknik-komputer": ["Teknik Komputer", "Sistem Komputer"],
  "keamanan-siber": ["Rekayasa Keamanan Siber", "Keamanan Siber"],
  "rekayasa-perangkat-lunak": ["Rekayasa Perangkat Lunak", "Teknologi Rekayasa Perangkat Lunak", "Teknik Rekayasa Perangkat Lunak"],
  "data-science": ["Sains Data", "Data Science"],
  statistika: ["Statistika", "Statistik"],
  kedokteran: ["Kedokteran", "Pendidikan Dokter"],
  "kedokteran-gigi": ["Kedokteran Gigi", "Pendidikan Dokter Gigi"],
  farmasi: ["Farmasi"],
  keperawatan: ["Keperawatan", "Ilmu Keperawatan"],
  "ilmu-gizi": ["Gizi", "Ilmu Gizi"],
  "teknik-sipil": ["Teknik Sipil"],
  "teknik-mesin": ["Teknik Mesin"],
  "teknik-elektro": ["Teknik Elektro"],
  "teknik-kimia": ["Teknik Kimia"],
  "teknik-industri": ["Teknik Industri"],
  manajemen: ["Manajemen"],
  akuntansi: ["Akuntansi"],
  "ilmu-ekonomi": ["Ilmu Ekonomi", "Ekonomi Pembangunan"],
  "bisnis-internasional": ["Bisnis Internasional", "Manajemen Bisnis Internasional", "Administrasi Bisnis Internasional"],
  "ilmu-hukum": ["Ilmu Hukum", "Hukum"],
  "hukum-bisnis": ["Hukum Bisnis"],
  psikologi: ["Psikologi"],
  "ilmu-komunikasi": ["Ilmu Komunikasi"],
  "hubungan-internasional": ["Hubungan Internasional", "Ilmu Hubungan Internasional"],
  sosiologi: ["Sosiologi"],
  "pendidikan-matematika": ["Pendidikan Matematika"],
  "pendidikan-bahasa-inggris": ["Pendidikan Bahasa Inggris"],
  "pendidikan-biologi": ["Pendidikan Biologi"],
  pgsd: ["Pendidikan Guru Sekolah Dasar", "PGSD"],
  "pendidikan-ips": ["Pendidikan Ilmu Pengetahuan Sosial", "Pendidikan IPS"],
  "desain-komunikasi-visual": ["Desain Komunikasi Visual"],
  arsitektur: ["Arsitektur", "Teknik Arsitektur"],
  "seni-musik": ["Seni Musik", "Musik", "Pendidikan Seni Musik"],
  "film-dan-televisi": ["Film dan Televisi", "Televisi dan Film", "TV dan Film", "Produksi Film dan Televisi"],
  agroteknologi: ["Agroteknologi", "Agroekoteknologi"],
  agribisnis: ["Agribisnis"],
  peternakan: ["Peternakan", "Ilmu Peternakan"],
  perikanan: ["Perikanan", "Ilmu Perikanan", "Akuakultur", "Budidaya Perairan", "Budidaya Perikanan"],
  "akuntansi-sektor-publik": ["Akuntansi Sektor Publik"],
};
