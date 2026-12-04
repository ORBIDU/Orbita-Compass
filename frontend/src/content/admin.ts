// Teks tetap portal Admin. Data akun lewat services/adminService.ts.

import type { Role } from "@/types/backend";

export const ADMIN_TITLES = {
  dashboard: "Beranda Admin",
  users: "Kelola Pengguna",
  newStudent: "Tambah Akun Siswa",
};

export const ADMIN_HEADER = {
  role: "Administrator",
  menuLabel: "Menu Admin",
  homeLabel: "ke beranda Admin",
  menu: { beranda: "Beranda", pengguna: "Pengguna", tambah: "Tambah Siswa" },
  notificationsEmptyBody: "Belum ada notifikasi untuk admin.",
};

export const ROLE_LABEL: Record<Role, string> = {
  STUDENT: "Siswa",
  BK_TEACHER: "Guru BK",
  WALI_KELAS: "Wali Kelas",
  ADMIN: "Admin",
};

export const ADMIN_DASHBOARD = {
  heroBody: "Kelola akun siswa dan guru, lalu pantau penggunaan ORBIDU dari satu tempat.",
  statsTitle: "Ringkasan platform",
  stats: {
    totalUsers: "Total akun",
    totalStudents: "Siswa",
    totalTeachers: "Guru BK",
    totalCompassAnalyses: "Analisis Compass",
    totalTryouts: "Tryout dikerjakan",
    totalBkBookings: "Booking konsultasi BK",
    totalUniversities: "Kampus di katalog",
    totalMajors: "Program studi di katalog",
  },
  quickTitle: "Akses cepat",
  newStudent: {
    title: "Tambah akun siswa",
    body: "Buat akun satu per satu atau impor banyak siswa sekaligus dari file CSV.",
    cta: "Tambah siswa",
  },
  users: {
    title: "Kelola pengguna",
    body: "Cari akun, cek status aktivasi, dan ubah peran pengguna.",
    cta: "Buka daftar pengguna",
  },
  pending: (n: number) => (n > 0 ? `${n} akun belum aktivasi` : "Semua akun sudah aktivasi"),
};

export const ADMIN_USERS = {
  title: "Kelola Pengguna",
  subtitle: "Semua akun ORBIDU. Akun baru harus mengganti password awal saat pertama masuk.",
  total: (n: number) => `${n} akun`,
  addStudent: "Tambah siswa",
  searchLabel: "Cari pengguna",
  searchPlaceholder: "Cari nama, email, atau sekolah...",
  roleFilterLabel: "Filter peran",
  roleAll: "Semua peran",
  statusFilterLabel: "Filter status",
  statusAll: "Semua status",
  status: { active: "Sudah aktivasi", pending: "Belum aktivasi" },
  statusHint: { pending: "Belum mengganti password awal atau belum mengisi persetujuan." },
  columns: { user: "Pengguna", role: "Peran", school: "Sekolah", status: "Status", created: "Dibuat", action: "Aksi" },
  you: "Kamu",
  noSchool: "—",
  changeRole: "Ubah peran",
  changeRoleFor: (name: string) => `Ubah peran ${name}`,
  emptyTitle: "Tidak ada pengguna yang cocok",
  emptyBody: "Coba ubah kata kunci atau filter pencarianmu.",
  resetFilter: "Hapus filter",
};

export const ROLE_DIALOG = {
  title: "Ubah peran pengguna",
  intro: (name: string, email: string) => `Pilih peran baru untuk ${name} (${email}).`,
  legend: "Peran",
  hints: {
    STUDENT: "Membuka portal siswa: tes minat bakat, Compass, Action Plan, dan latihan.",
    BK_TEACHER: "Membuka portal Guru BK: memantau siswa lintas kelas dan mencatat konseling.",
    ADMIN: "Akses penuh portal Admin, termasuk membuat akun dan mengubah peran.",
  },
  waliNote: "Peran Wali Kelas belum bisa dipilih karena belum tersedia di server.",
  warnAdmin: "Hati-hati: admin bisa mengubah peran semua akun, termasuk akunmu.",
  cancel: "Batal",
  save: "Simpan peran",
  saving: "Menyimpan...",
  success: (name: string, role: string) => `Peran ${name} sekarang ${role}.`,
};

export const NEW_STUDENT = {
  title: "Tambah Akun Siswa",
  subtitle: "Akun siswa dibuat admin, tidak ada pendaftaran mandiri. Siswa wajib mengganti password awal saat pertama masuk.",
  back: "Kembali ke daftar pengguna",
  tabs: { single: "Satu siswa", bulk: "Impor CSV" },
  tabsLabel: "Cara menambah akun",
  form: {
    name: "Nama lengkap",
    namePlaceholder: "mis. Dimas Saputra",
    email: "Email",
    emailPlaceholder: "nama@sekolah.sch.id",
    school: "Nama sekolah",
    schoolPlaceholder: "mis. SMA Negeri 1 Palembang",
    grade: "Kelas",
    gradeEmpty: "Belum diisi",
    city: "Kota",
    cityPlaceholder: "mis. Palembang",
    password: "Password awal (opsional)",
    passwordHint: "Kosongkan supaya server membuat password acak.",
    optional: "opsional",
    submit: "Buat akun",
    submitting: "Membuat akun...",
  },
  errors: {
    name: "Nama wajib diisi.",
    email: "Email wajib diisi.",
    emailFormat: "Format email belum benar.",
    passwordShort: "Password minimal 8 karakter.",
    passwordMix: "Password harus berisi huruf dan angka.",
  },
  created: {
    title: "Akun siswa berhasil dibuat",
    body: (name: string) => `Bagikan email dan password awal ini ke ${name}. Password hanya tampil sekali, jadi simpan sebelum menutup halaman.`,
    email: "Email",
    password: "Password awal",
    copy: "Salin",
    copied: "Tersalin",
    another: "Tambah siswa lain",
    toUsers: "Lihat daftar pengguna",
  },
};

export const BULK = {
  intro: "Unggah file CSV dengan baris pertama berisi judul kolom. Kolom wajib: nama dan email. Kolom lain opsional: sekolah, kelas, kota, password.",
  excelTip: "Dari Excel atau Google Sheets: pilih File → Simpan sebagai / Download → CSV.",
  template: "Unduh contoh CSV",
  templateFile: "contoh-akun-siswa.csv",
  /** Isi file contoh (judul kolom + dua baris contoh). */
  templateRows: [
    ["nama", "email", "sekolah", "kelas", "kota", "password"],
    ["Dimas Saputra", "dimas@sekolah.sch.id", "SMA Negeri 1 Palembang", "10", "Palembang", ""],
    ["Sinta Maharani", "sinta@sekolah.sch.id", "SMA Negeri 1 Palembang", "11", "Palembang", ""],
  ],
  pick: "Pilih file CSV",
  pickHint: (max: number) => `Maksimal ${max} baris per impor.`,
  change: "Ganti file",
  previewTitle: (n: number) => `Pratinjau ${n} baris`,
  ready: (n: number) => `${n} siap dibuat`,
  invalid: (n: number) => `${n} perlu diperbaiki`,
  columns: { row: "Baris", name: "Nama", email: "Email", school: "Sekolah", grade: "Kelas", city: "Kota", note: "Catatan" },
  rowOk: "Siap",
  submit: (n: number) => `Buat ${n} akun`,
  submitting: "Membuat akun...",
  invalidSkipped: "Baris yang perlu diperbaiki tidak ikut dikirim.",
  errors: {
    empty: "File kosong atau hanya berisi judul kolom.",
    noColumns: "Kolom nama dan email tidak ditemukan. Pastikan baris pertama berisi judul kolom.",
    tooMany: (max: number) => `Terlalu banyak baris. Maksimal ${max} baris per impor.`,
    read: "File tidak bisa dibaca. Pastikan formatnya CSV.",
    name: "Nama kosong",
    email: "Email kosong",
    emailFormat: "Format email salah",
    grade: "Kelas harus 10, 11, atau 12",
    duplicate: (row: number) => `Email sama dengan baris ${row}`,
    password: "Password minimal 8 karakter, huruf dan angka",
  },
  result: {
    title: "Impor selesai",
    created: (n: number) => `${n} akun dibuat`,
    skipped: (n: number) => `${n} dilewati`,
    accountsTitle: "Password awal (hanya tampil sekali)",
    download: "Unduh daftar password (CSV)",
    downloadFile: "password-awal-siswa.csv",
    errorsTitle: "Baris yang dilewati server",
    rowLabel: (row: number) => `Baris ${row}`,
    again: "Impor file lain",
  },
};

/** Pesan baris dari server (POST /admin/students/bulk masih berbahasa Inggris sebagian). */
export const BULK_SERVER_MESSAGE: Record<string, string> = {
  "Name and email are required": "Nama dan email wajib diisi",
  "Email sudah terdaftar": "Email sudah terdaftar",
};
