// Teks tetap portal Guru BK (header, hero, judul tab). Data siswa tetap lewat
// services/bkService.ts.

export const BK_TITLES = {
  dashboard: "Beranda Guru BK",
  siswa: "Pusat Data Siswa",
  detail: "Detail Siswa",
};

export const BK_HEADER = {
  role: "Guru BK",
  defaultJabatan: "Konselor",
  menuLabel: "Menu Guru BK",
  homeLabel: "ke beranda Guru BK",
  menu: { beranda: "Beranda", siswa: "Data Siswa" },
  notificationsEmptyBody: "Pengajuan konseling dan pengingat siswa prioritas akan muncul di sini.",
};

export const BK_HERO = {
  body: "Pantau perkembangan potensi, kesiapan jurusan, dan kebutuhan konseling siswa di seluruh sekolah.",
  tahunAjaran: (t: string) => `Tahun Ajaran ${t}`,
  ringkasan: (kelas: number, siswa: number) => `${kelas} Kelas · ${siswa} Siswa`,
};
