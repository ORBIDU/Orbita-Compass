// Teks umum yang dipakai banyak halaman.

import { BRAND } from "@/config/brand";

export const LOAD_ERROR = "Bagian ini gagal dimuat.";
export const RETRY = "Coba lagi";

/** Label kecil yang selalu tampil di mode dummy (VITE_USE_MOCK=true). */
export const DEMO_LABEL = "Versi demo, data contoh";

/** Label kartu contoh UI di situs publik, supaya tidak dikira data sungguhan. */
export const CONTOH_TAMPILAN = "Contoh tampilan";

/** Halaman error (errorElement router) saat komponen crash atau file halaman gagal dimuat. */
export const ERROR_PAGE = {
  title: "Ada yang tidak beres di halaman ini",
  body: "Coba muat ulang halaman. Kalau masih terjadi, kembali dulu lalu buka lagi beberapa saat kemudian.",
  reload: "Muat ulang",
  home: "Kembali ke beranda",
  portal: "Kembali ke Dashboard",
  updating: "Memuat versi terbaru...",
  /** Hanya tampil di mode development. */
  detail: "Detail error (hanya terlihat saat development)",
};

/** Judul tab browser untuk halaman yang tidak punya judul di content lain (lib/usePageTitle.ts). */
export const PAGE_TITLES = {
  dashboard: "Dashboard",
  masuk: "Masuk",
  daftar: "Daftar",
  aktivasi: "Aktivasi akun",
  syaratKetentuan: "Syarat & Ketentuan",
  kebijakanPrivasi: "Kebijakan Privasi",
  notFound: "Halaman tidak ditemukan",
  error: "Terjadi kesalahan",
  latihan: "Latihan",
  latihanSoal: "Latihan Soal",
};

/** Label kecil yang dipakai banyak komponen (tombol ikon, area memuat, navigasi). */
export const UI = {
  loading: "Memuat",
  loadingPage: "Memuat...",
  loadingApp: `Memuat ${BRAND.name}...`,
  preparingPortal: "Menyiapkan portal...",
  close: "Tutup",
  breadcrumb: "Breadcrumb",
  portalMenu: "Menu portal",
  done: "Selesai",
  showPassword: "Tampilkan password",
  hidePassword: "Sembunyikan password",
};

/** Halaman tidak ditemukan (404). */
export const NOT_FOUND = {
  title: "Halaman tidak ditemukan",
  body: "Sepertinya kamu keluar dari orbit. Alamat yang dibuka tidak ada atau sudah dipindahkan.",
  toPortal: "Kembali ke Dashboard",
  toHome: "Kembali ke beranda",
};

/** Menu notifikasi dan menu akun di header portal. */
/** Sidebar portal di laptop. */
export const SIDEBAR = {
  beranda: "Kembali ke beranda",
  menu: "Menu",
  lainnya: "Lainnya",
};

export const HEADER_MENU = {
  notifications: "Notifikasi",
  notificationsEmpty: "Belum ada notifikasi",
  notificationsEmptyBody: "Pengingat Action Plan dan hasil tryout akan muncul di sini.",
  account: (name: string) => `Menu akun ${name}`,
  profile: "Profil",
  explore: "Explore Jurusan",
  logout: "Keluar",
  beranda: "Beranda",
};

/** Label Persiapan yang dipakai dropdown desktop dan bottom sheet HP. */
export const PERSIAPAN_LABELS = {
  soon: "Segera hadir",
  skdMismatch: "Kurang selaras dengan profilmu",
};

