// Teks tetap portal Wali Kelas (header, hero, judul tab). Data siswa tetap lewat
// services/waliService.ts.

export const WALI_TITLES = {
  dashboard: "Beranda Wali Kelas",
  siswa: "Data Siswa Kelas",
  detail: "Detail Siswa",
};

export const WALI_HEADER = {
  role: "Wali Kelas",
  menuLabel: "Menu Wali Kelas",
  homeLabel: "ke beranda Wali Kelas",
  menu: { beranda: "Beranda", siswa: "Data Siswa" },
  notificationsEmptyBody: "Catatan dan rekomendasi Guru BK untuk siswa kelasmu akan muncul di sini.",
};

export const WALI_HERO = {
  body: "Pantau perkembangan nilai, kelengkapan profil, dan catatan Guru BK untuk siswa di kelasmu.",
  kelas: (k: string) => `Wali Kelas ${k}`,
  tahunAjaran: (t: string) => `Tahun Ajaran ${t}`,
  siswa: (n: number) => `${n} Siswa`,
};
