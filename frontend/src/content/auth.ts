// Teks halaman Masuk, Daftar, dan Aktivasi akun, mengikuti docs/design/auth.
// Nama brand diambil dari config/brand.ts. Daftar mandiri menghasilkan akun
// publik (SPEK bagian 12–13); akun sekolah tetap dibuat admin.

import { BRAND } from "@/config/brand";

export const MIN_PASSWORD = 8;

export const AUTH_PANEL = {
  greeting: `Hi, ${BRAND.audience}!`,
  title: "Setiap siswa punya orbitnya sendiri.",
  subtitle: "Kenali dirimu. Temukan arahmu. Mulai langkahmu.",
  homeLabel: `${BRAND.name}, kembali ke beranda`,
  backLabel: "Kembali ke beranda",
};

export const AUTH_MASUK = {
  title: "Selamat datang kembali",
  subtitle: "Masuk untuk melanjutkan rencana dan latihanmu.",
  submit: "Masuk",
  submitting: "Memeriksa...",
  noAccount: "Belum punya akun?",
  registerCta: "Daftar gratis",
};

/**
 * Catatan di halaman Daftar/Masuk saat tamu membuka halaman yang wajib login
 * (config/navigation.ts MEMBER_PATHS). Kunci `features` = awalan alamat halaman.
 */
export const AUTH_GATE = {
  note: (fitur: string) => `${fitur} khusus untuk pengguna terdaftar. Daftar gratis atau masuk dulu, nanti kamu langsung dibawa ke sana.`,
  features: {
    "/eksplor": "Eksplor Jurusan & Kampus",
    "/jurusan": "Eksplor Jurusan",
    "/kampus": "Eksplor Kampus",
  } as Record<string, string>,
};

/** Tombol masuk/daftar dengan Google (API_CONTRACT 19.1). */
export const AUTH_GOOGLE = {
  button: "Lanjut dengan Google",
  divider: "atau pakai email",
  loading: "Menghubungkan...",
  error: "Belum bisa masuk dengan Google. Coba lagi sebentar lagi.",
  /** Hanya tampil di mode dummy. */
  demoNote: "Simulasi: masuk sebagai akun Google contoh.",
};

export const AUTH_DAFTAR = {
  title: "Buat akun siswa",
  // Akun daftar mandiri = akun publik Siap SNBP (SPEK bagian 12): portal ringan, tanpa latihan soal.
  subtitle: "Daftar gratis untuk cek peluang SNBP dari nilai rapor dan prestasimu, tanpa menunggu sekolah.",
  submit: "Daftar sekarang",
  submitting: "Mendaftarkan...",
  hasAccount: "Sudah punya akun?",
  loginCta: "Masuk",
  fields: {
    name: { label: "Nama lengkap", placeholder: "Contoh: Nadia Putri" },
    schoolName: { label: "Asal sekolah (opsional)", placeholder: "Contoh: SMAN 1 Jakarta" },
    grade: { label: "Kelas (opsional)", empty: "Pilih kelas" },
    city: { label: "Kota/kabupaten (opsional)", placeholder: "Contoh: Palembang" },
    repeatPassword: { label: "Ulangi password", placeholder: "Ketik ulang password" },
  },
  errors: {
    nameEmpty: "Nama lengkap wajib diisi.",
    fallback: "Gagal mendaftar. Coba lagi.",
  },
};

export const AUTH_FIELDS = {
  email: { label: "Email", placeholder: "nama@email.com" },
  password: { label: "Password", placeholder: "Masukkan password" },
};

export const AUTH_ERRORS = {
  emailEmpty: "Email wajib diisi.",
  emailFormat: "Format email belum benar. Contoh: nama@email.com",
  passwordEmpty: "Password wajib diisi.",
  masukFallback: "Gagal masuk. Coba lagi.",
};

export const AUTH_FORGOT = {
  trigger: "Lupa password?",
  title: "Reset password lewat WhatsApp",
  body: `Untuk sementara, reset password dibantu langsung oleh tim ${BRAND.name}. Kirim pesan dengan email akunmu, nanti kami bantu.`,
  cta: `Chat WhatsApp ${BRAND.name}`,
};

/**
 * Aktivasi akun saat pertama masuk (/aktivasi): ganti password awal dari admin,
 * lalu dua persetujuan. Syarat & Ketentuan dan Kebijakan Privasi belum punya
 * halaman, jadi sementara tampil sebagai teks tebal. Ubah jadi link setelah
 * halamannya dibuat (lihat SPEK_SISWA.md bagian "Sebelum rilis").
 */
export const AKTIVASI = {
  step: (no: number, total: number) => `Langkah ${no} dari ${total}`,
  logout: "Bukan akunmu? Keluar",
  password: {
    title: "Buat password barumu",
    subtitle: "Akunmu masih memakai password awal dari admin. Ganti dulu dengan password yang hanya kamu ketahui.",
    next: "Password baru",
    nextPlaceholder: `Minimal ${MIN_PASSWORD} karakter`,
    nextHint: `Minimal ${MIN_PASSWORD} karakter, campuran huruf dan angka.`,
    repeat: "Ulangi password baru",
    repeatPlaceholder: "Ketik ulang password baru",
    submit: "Simpan password",
    submitting: "Menyimpan...",
  },
  /** Akun publik Siap SNBP yang belum mengisi kelas (mis. daftar lewat Google). */
  profile: {
    title: "Lengkapi datamu",
    subtitle: "Kelas dipakai untuk menentukan semester rapor yang dihitung di Siap SNBP.",
    grade: "Kelas",
    gradeEmpty: "Pilih kelas",
    gradeOptions: [
      { value: "10", label: "Kelas 10" },
      { value: "11", label: "Kelas 11" },
      { value: "12", label: "Kelas 12" },
    ],
    school: "Asal sekolah (opsional)",
    schoolPlaceholder: "Contoh: SMAN 1 Palembang",
    city: "Kota/kabupaten (opsional)",
    cityPlaceholder: "Contoh: Palembang",
    gradeError: "Pilih kelasmu dulu.",
    submit: "Simpan dan lanjut",
    submitting: "Menyimpan...",
  },
  consent: {
    title: "Satu langkah lagi",
    subtitle: `Baca dan centang dua persetujuan ini sebelum mulai memakai ${BRAND.name}.`,
    parent: `Orang tua/wali sudah mengetahui dan menyetujui aku memakai ${BRAND.name}.`,
    terms: {
      before: "Aku setuju dengan ",
      terms: "Syarat & Ketentuan",
      between: " dan ",
      privacy: "Kebijakan Privasi",
      after: ` ${BRAND.name}.`,
    },
    submit: "Setuju dan lanjut",
    submitting: "Menyimpan...",
  },
  errors: {
    nextEmpty: "Password baru wajib diisi.",
    tooShort: `Password baru minimal ${MIN_PASSWORD} karakter.`,
    needMix: "Gunakan campuran huruf dan angka.",
    mismatch: "Password tidak sama. Coba ketik ulang.",
    sameAsInitial: "Password baru harus berbeda dari password awal.",
    parentEmpty: "Centang persetujuan orang tua/wali untuk melanjutkan.",
    termsEmpty: "Centang persetujuan Syarat & Ketentuan untuk melanjutkan.",
    fallback: "Gagal menyimpan. Coba lagi.",
  },
};
