import {
  BookOpenCheck,
  CalendarCheck,
  Compass,
  Landmark,
  LayoutGrid,
  PenLine,
  Rocket,
  Search,
  Shield,
  Target,
  Trophy,
  UserRound,
  UserSearch,
  type LucideIcon,
} from "lucide-react";
import { BRAND } from "@/config/brand";
import type { Role } from "@/types/backend";

/** Semua URL aplikasi di satu tempat (sesuai peta halaman docs/SPEK_SISWA.md). */
export const ROUTES = {
  landing: "/",
  /** Eksplor: satu halaman untuk Jurusan dan Kampus, mode dipilih lewat ?mode=kampus. */
  eksplor: "/eksplor",
  jurusan: "/eksplor",
  /** Halaman untuk sekolah, guru BK, dan wali kelas (Kemitraan Sekolah). */
  untukSekolah: "/sekolah",
  tentangKami: "/tentang-kami",
  syaratKetentuan: "/syarat-ketentuan",
  kebijakanPrivasi: "/kebijakan-privasi",
  /** FAQ dan Hubungi Kami ada di bagian paling bawah beranda. */
  faq: "/#faq",
  kontak: "/#kontak",
  jurusanDetail: (id: string) => `/jurusan/${id}`,
  /** Daya tampung satu kelompok prodi di semua PTN, mis. /jurusan/prodi/informatika-s1. */
  prodiDayaTampung: (kunci: string) => `/jurusan/prodi/${kunci}`,
  /** Eksplor Kampus (SPEK bagian 13, 12D). */
  kampus: "/eksplor?mode=kampus",
  kampusDetail: (slug: string) => `/kampus/${slug}`,
  /**
   * Halaman pengenalan Latihan Soal (SPEK 12E), terbuka untuk semua. Latihannya sendiri
   * dikerjakan di dashboard (portal: Persiapan → Siap TKA/SNBT/SKD).
   */
  latihanSoal: "/latihan-soal",
  masuk: "/masuk",
  /** Daftar mandiri (POST /auth/signup). Akun ini menjadi akun publik (SPEK bagian 12–13). */
  daftar: "/daftar",
  /** Login pertama: ganti password awal + persetujuan (SPEK bagian 3). */
  aktivasi: "/aktivasi",
  portal: "/portal",
  analisisPotensi: "/portal/analisis-potensi",
  compass: "/portal/compass",
  beasiswa: "/portal/beasiswa",
  actionPlan: "/portal/action-plan",
  persiapan: "/portal/persiapan",
  persiapanSnbp: "/portal/persiapan/snbp",
  persiapanUjian: (ujian: UjianKey) => `/portal/persiapan/${ujian}`,
  /** Pengerjaan latihan Action Plan (id latihan rencana). */
  latihan: (practiceId: string) => `/portal/latihan/${practiceId}`,
  /** Hasil + pembahasan latihan (Action Plan atau latihan bebas). */
  latihanHasil: (sessionId: string) => `/portal/latihan/${sessionId}/hasil`,
  /** Latihan bebas satu subtes/mapel dari halaman Siap. */
  latihanBebas: (ujian: UjianKey, subject: string) => `/portal/latihan/bebas?ujian=${ujian}&subtes=${encodeURIComponent(subject)}`,
  tryout: (packageId: string) => `/portal/tryout/${packageId}`,
  laporan: (packageId: string) => `/portal/tryout/${packageId}/laporan`,
  profil: "/portal/profil",
  /** Prestasi untuk akun publik Siap SNBP (akun sekolah memakai tab Prestasi di Analisis Potensi). */
  prestasi: "/portal/prestasi",
  // ── Portal Wali Kelas ──────────────────────────────────────────────────────
  walikelas: "/walikelas",
  walikelasSiswa: "/walikelas/siswa",
  walikelasDetailSiswa: (id: number | string) => `/walikelas/siswa/${id}`,
  // ── Portal Guru BK ─────────────────────────────────────────────────────────
  bk: "/bk",
  bkSiswa: "/bk/siswa",
  bkDetailSiswa: (id: number | string) => `/bk/siswa/${id}`,
  // ── Portal Admin ───────────────────────────────────────────────────────────
  admin: "/admin",
  adminPengguna: "/admin/pengguna",
  adminTambahSiswa: "/admin/pengguna/baru",
} as const;

/** Portal guru/admin per peran. Siswa memakai portal siswa (/portal). */
export const STAFF_HOME: Partial<Record<Role, string>> = {
  WALI_KELAS: ROUTES.walikelas,
  BK_TEACHER: ROUTES.bk,
  ADMIN: ROUTES.admin,
};

export type UjianKey = "tka" | "snbt" | "skd";
export const UJIAN_KEYS: UjianKey[] = ["tka", "snbt", "skd"];

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  /** true = aktif hanya jika URL sama persis (untuk Dashboard). */
  end?: boolean;
  /** Halaman lain yang termasuk menu ini (mis. Beasiswa di bawah Compass). */
  activeFor?: string[];
}

export interface PersiapanItem {
  label: string;
  description: string;
  icon: LucideIcon;
  /** null = belum tersedia, tampil "Segera hadir" dan tidak bisa diklik. */
  to: string | null;
}

// Menu portal desktop, berurutan sesuai SPEK bagian 4 dan
// docs/design/portal/PortalHeader.dc.html. "Persiapan" berupa dropdown dan
// disisipkan setelah Action Plan oleh komponen menu.
export const PORTAL_NAV_BEFORE: NavItem[] = [
  { label: "Dashboard", to: ROUTES.portal, icon: LayoutGrid, end: true },
  { label: "Analisis Potensi", to: ROUTES.analisisPotensi, icon: UserSearch },
  { label: BRAND.compassName, to: ROUTES.compass, icon: Compass, activeFor: [ROUTES.beasiswa] },
  { label: "Action Plan", to: ROUTES.actionPlan, icon: CalendarCheck },
];

export const PORTAL_NAV_AFTER: NavItem[] = [{ label: "Explore Jurusan", to: ROUTES.jurusan, icon: Search }];

/**
 * Menu bawah di HP (docs/design/portal/Portal-Dashboard-HP.dc.html): 4 item
 * ini + tombol Persiapan yang membuka bottom sheet. Explore Jurusan dibuka
 * lewat kartu di Dashboard dan menu akun.
 */
export const MOBILE_NAV: NavItem[] = [
  { label: "Dashboard", to: ROUTES.portal, icon: LayoutGrid, end: true },
  { label: "Analisis", to: ROUTES.analisisPotensi, icon: UserSearch },
  { label: "Compass", to: ROUTES.compass, icon: Compass, activeFor: [ROUTES.beasiswa] },
  { label: "Rencana", to: ROUTES.actionPlan, icon: CalendarCheck },
];

export const PERSIAPAN_LABEL = "Persiapan";
export const PERSIAPAN_ICON = Target;

/** Ujian yang latihannya sudah dibuka untuk akun daftar mandiri. TKA dan SKD menyusul ("Segera hadir"). */
export const PUBLIC_UJIAN: UjianKey[] = ["snbt"];

export const PERSIAPAN_ITEMS: PersiapanItem[] = [
  { label: "Siap SNBP", description: "Cek peluang lewat nilai rapor", icon: Landmark, to: ROUTES.persiapanSnbp },
  { label: "Siap TKA", description: "Latihan Tes Kemampuan Akademik", icon: BookOpenCheck, to: ROUTES.persiapanUjian("tka") },
  { label: "Siap SNBT", description: "Latihan dan tryout UTBK-SNBT", icon: PenLine, to: ROUTES.persiapanUjian("snbt") },
  { label: "Siap SKD", description: "Latihan tes sekolah kedinasan", icon: Shield, to: ROUTES.persiapanUjian("skd") },
  { label: "Siap Mandiri", description: "Ujian mandiri kampus", icon: Rocket, to: null },
];

/**
 * Portal akun daftar mandiri (SPEK bagian 12, diperbarui 12E): Dashboard, lalu
 * Persiapan (dropdown desktop / bottom sheet HP: Rasionalisasi SNBP dan latihan
 * TKA, SNBT, SKD), lalu Prestasi dan Profil. Halaman portal lain dialihkan ke Dashboard.
 */
export const PUBLIC_NAV_BEFORE: NavItem[] = [{ label: "Dashboard", to: ROUTES.portal, icon: LayoutGrid, end: true }];
export const PUBLIC_NAV_AFTER: NavItem[] = [
  { label: "Prestasi", to: ROUTES.prestasi, icon: Trophy },
  { label: "Profil", to: ROUTES.profil, icon: UserRound },
];

/** Halaman portal yang boleh dibuka akun publik. */
export const PUBLIC_PORTAL_PATHS: string[] = [
  ...[...PUBLIC_NAV_BEFORE, ...PUBLIC_NAV_AFTER].map((item) => item.to),
  ROUTES.persiapanSnbp,
  ...PUBLIC_UJIAN.map((ujian) => ROUTES.persiapanUjian(ujian)),
];

/** Awalan halaman portal yang juga boleh dibuka akun daftar mandiri: pengerjaan, hasil latihan, dan laporan tryout. */
export const PUBLIC_PORTAL_PREFIXES: string[] = ["/portal/latihan/", "/portal/tryout/"];

/**
 * Halaman situs publik di luar portal (Eksplor Jurusan & Kampus). Sekarang terbuka
 * tanpa login; daftar ini dipakai supaya setelah masuk pengguna boleh kembali ke
 * halaman ini (bukan dipaksa ke portal). Nama fiturnya ada di content/auth.ts (AUTH_GATE).
 */
export const MEMBER_PATHS: string[] = [ROUTES.eksplor, "/jurusan", "/kampus"];
