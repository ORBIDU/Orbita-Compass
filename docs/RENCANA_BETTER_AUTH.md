# Rencana pindah login ke Better Auth

Status: **sudah dipasang** (20 Desember 2026), menunggu tinjauan Naufal. Ringkasan hasil dan bedanya dengan rencana ada di `API_CONTRACT.md` 20.7 (antara lain: backend tetap CommonJS, handler `/api/auth/*` belum dipasang, password lama dipindah otomatis saat login).
Menggantikan catatan "ditunda" di `API_CONTRACT.md` 20.7.

## Kondisi sekarang
- Login ditulis sendiri di `backend-api/src/controllers/authController.ts`: password di-hash dengan bcrypt, lalu backend membuat token JWT yang berlaku 7 hari.
- Frontend menyimpan token itu di `localStorage` dan mengirimnya sebagai `Authorization: Bearer` (`frontend/src/services/http.ts`).
- Ada 9 file backend yang membaca `req.user` dari middleware `authenticateToken`.

Kelemahan yang ditutup oleh Better Auth:
- Token tidak bisa dicabut. Setelah ganti password atau keluar, token lama tetap berlaku sampai 7 hari.
- `JWT_SECRET` punya nilai cadangan yang tertulis di kode.
- Tidak ada batas percobaan login (rate limit).
- Token di `localStorage` bisa dicuri kalau ada celah XSS.
- Lupa password, verifikasi email, dan login Google harus ditulis sendiri.

## Yang akan dikerjakan

**1. Pasang library**
- `better-auth` di `backend-api`.
- Prisma tetap versi 6 kalau adaptornya cocok. Kalau ternyata harus Prisma 7, berhenti dulu dan tanya.

**2. Backend diubah ke ESM** (`"type": "module"`)
- Syarat dari Better Auth: CommonJS tidak didukung.
- Perubahannya mekanis: impor antar-file diberi akhiran `.js`, dan `tsconfig` disesuaikan. Logikanya tidak berubah.
- `api/index.ts` (Vercel) ikut dicek.

**3. Database**, lewat migrasi Prisma:
- Tabel baru `Session`, `Account`, dan `Verification`.
- `User` ditambah kolom `emailVerified`. `image` dipetakan ke `avatarUrl` yang sudah ada.
- `role`, `mustChangePassword`, persetujuan, dan profil tetap di `User`.
- Hash password lama dipindah ke `Account` (penyedia "credential"). Better Auth diberi fungsi cek bcrypt, jadi **akun lama dan akun demo seed tetap bisa masuk dengan password yang sama**.
- `seed.ts` disesuaikan.

**4. Sesi pakai cookie `httpOnly`**
- Frontend dan backend satu alamat (orbidu.com), jadi cookie paling aman.
- Token tidak lagi tersimpan di `localStorage`.
- Saat dev, Vite diberi proxy `/api` ke backend supaya tetap satu alamat.

**5. Endpoint**
- Endpoint yang dipakai frontend tetap sama: `/api/v1/auth/login`, `signup`, `me`, `first-password`, `consent`, `password`. Isinya sekarang memanggil Better Auth, dan pesan error tetap berbahasa Indonesia.
- Better Auth sendiri dipasang di `/api/auth/*` untuk keluar, Google, dan lupa password nanti.
- `authenticateToken` diganti pengecekan sesi Better Auth. Bentuk `req.user` (`id`, `email`, `role`) tetap sama, jadi 9 file lain tidak perlu diubah.
- Setelah ganti password, sesi lain dicabut.
- Tombol "Keluar" menghapus sesi di server.

**6. Frontend**
- `http.ts`: kirim cookie (`credentials: "include"`), hapus penyimpanan token.
- `AuthContext`: alur logout disesuaikan.
- Mode dummy (`VITE_USE_MOCK`) tidak terpengaruh.

**7. Keamanan dasar**
- Rate limit login dan daftar bawaan Better Auth dinyalakan.
- `BETTER_AUTH_SECRET` wajib diisi di `.env`. Tanpa itu, server menolak jalan (tidak ada nilai cadangan).
- CORS dibatasi ke alamat frontend.

## Belum dikerjakan sekarang
- **Login Google.** Butuh Client ID dari Google Cloud Console milik tim. Setelah ada, tinggal diaktifkan di konfigurasi.
- **Lupa password dan verifikasi email.** Butuh layanan pengirim email.

## Risiko dan cara mengeceknya
- **Migrasi mengubah database.** Dijalankan dulu di database lokal/dev. Database produksi hanya setelah Maulana dan Naufal setuju, dan setelah ada cadangan.
- **Uji sebelum selesai:**
  - masuk dengan akun seed (siswa, wali, BK, admin);
  - daftar akun baru;
  - aktivasi dan ganti password pertama;
  - keluar;
  - token atau cookie lama ditolak setelah ganti password;
  - build backend dan frontend.
- **Cara mundur:** semua perubahan ada di satu branch. Kalau gagal, branch tidak digabung.
