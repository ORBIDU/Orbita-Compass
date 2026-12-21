# Langkah supaya siswa bisa memakai akun sendiri

Dibuat 20 Desember 2026. Urutannya penting: kerjakan dari Tahap 1 ke bawah.
Rincian teknis login ada di `API_CONTRACT.md` 20.7 dan `RENCANA_BETTER_AUTH.md`.

Siapa mengerjakan:
- **Maulana**: pemilik frontend dan perubahan login.
- **Naufal**: backend dan database.
- **Claude**: mengerjakan kode setelah bahan dari tim ada.

---

## Tahap 1: Rilis login Better Auth (daftar dengan email)

Hasil: teman-teman bisa daftar dan masuk dengan email + password di situs online.

| # | Langkah | Siapa |
|---|---|---|
| 1 | Commit perubahan Better Auth di branch `frontend-siswa`, lalu push. | Maulana |
| 2 | Naufal meninjau perubahan di `backend-api/` (login, soal latihan, persetujuan wali). | Naufal |
| 3 | **Cadangkan database online** sebelum mengubah apa pun. | Naufal |
| 4 | Di server online, isi env: `BETTER_AUTH_SECRET` (acak, minimal 32 karakter), `BETTER_AUTH_URL` (mis. `https://orbidu.com`), `CORS_ORIGINS` (alamat situs). Hapus `JWT_SECRET`. | Naufal |
| 5 | Jalankan `npx prisma db push` di database online. Ini menambah tabel `Session`, `Account`, `Verification`; data lama tidak dihapus. | Naufal |
| 6 | Gabungkan branch ke `main` dan deploy. Frontend dan backend harus **satu alamat** (Vercel/Docker yang sekarang sudah begitu). | Naufal + Maulana |
| 7 | Pastikan situs online memakai `VITE_USE_MOCK=false` (mode backend). Mode demo hanya menyimpan akun di browser. | Maulana |
| 8 | Uji di situs online: daftar akun baru, keluar, masuk lagi, ganti password, akun demo lama masih bisa masuk. | Maulana |

Cara membuat `BETTER_AUTH_SECRET` (PowerShell):
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

---

## Tahap 2: Masuk dengan Google

Hasil: tombol "Lanjut dengan Google" di halaman Masuk dan Daftar berfungsi. Email dari Google pasti asli.

**Kode sudah siap** (21 Des 2026): tinggal mengisi env. Tanpa `GOOGLE_CLIENT_ID`, login Google mati dan tombolnya disembunyikan.

| # | Langkah | Siapa |
|---|---|---|
| 1 | Buka [Google Cloud Console](https://console.cloud.google.com/), buat project (mis. "ORBIDU"). Pakai akun Google milik tim, bukan akun pribadi. | Maulana |
| 2 | Menu **APIs & Services → OAuth consent screen**: pilih *External*, isi nama aplikasi ORBIDU, email kontak tim, logo (opsional). | Maulana |
| 3 | Di bagian **Test users**, tambahkan email Google teman-teman yang ikut uji coba (maksimal 100). | Maulana |
| 4 | Menu **Credentials → Create credentials → OAuth client ID**, tipe *Web application*. | Maulana |
| 5 | Isi **Authorized JavaScript origins**: `https://orbidu.com` (dan `https://www.orbidu.com` kalau dipakai), plus `http://localhost:5173` untuk tes. | Maulana |
| 6 | Isi **Authorized redirect URIs**: `https://orbidu.com/api/auth/callback/google` dan, untuk tes di laptop, `http://localhost:5173/api/auth/callback/google`. Alamatnya selalu `<BETTER_AUTH_URL>/api/auth/callback/google`. | Maulana |
| 7 | Simpan **Client ID** dan **Client Secret**. Isi di Vercel (Environment Variables) sebagai `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET`, lalu tambah `VITE_GOOGLE_LOGIN=true` supaya tombolnya tampil. **Jangan** kirim secret lewat chat atau taruh di repo. | Maulana / Naufal |
| 8 | ✅ Sudah: login Google di Better Auth dan tombol di frontend. Akun Google baru otomatis jadi akun siswa (profil dibuat). Email yang sudah terdaftar dengan password **tidak** disambungkan otomatis (diminta masuk pakai password), supaya orang lain tidak bisa mendaftar duluan memakai email kita. Ini bisa dilonggarkan setelah ada verifikasi email (Tahap 3). | Claude |
| 9 | Redeploy di Vercel, lalu coba "Lanjut dengan Google" di orbidu.com dengan akun test user. Tes di laptop (opsional): `.env` backend `BETTER_AUTH_URL=http://localhost:5173`, `.env` frontend `VITE_GOOGLE_LOGIN=true`. | Maulana + Naufal |
| 10 | Sebelum dibuka untuk umum (lebih dari 100 orang): ajukan **verifikasi aplikasi** ke Google. Butuh halaman Kebijakan Privasi dan Syarat & Ketentuan yang sudah final di situs. | Maulana |

---

## Tahap 3: Verifikasi email dan lupa password

Hasil: yang daftar dengan email harus klik link di email dulu, dan siswa bisa mengatur ulang password sendiri.

| # | Langkah | Siapa |
|---|---|---|
| 1 | Pilih layanan pengirim email. Saran: **Resend** (gratis 3.000 email/bulan) atau **Brevo** (gratis 300 email/hari). | Maulana |
| 2 | Daftarkan domain (mis. `orbidu.com`) di layanan itu dan tambahkan catatan DNS yang diminta (SPF/DKIM), supaya email tidak masuk spam. | Maulana |
| 3 | Simpan API key-nya di `.env` backend (mis. `RESEND_API_KEY`) dan tentukan alamat pengirim (mis. `noreply@orbidu.com`). | Maulana |
| 4 | Pasang verifikasi email dan lupa password di Better Auth, buat isi email berbahasa Indonesia, dan halaman "Cek emailmu" serta "Atur ulang password" di frontend. | Claude |
| 5 | Putuskan nasib akun lama yang emailnya belum terverifikasi: tetap boleh masuk (disarankan) atau wajib verifikasi saat masuk berikutnya. | Maulana + Naufal |
| 6 | Uji: daftar dengan email asli, klik link, coba lupa password. | Maulana |

---

## Yang perlu disiapkan dan dikirim ke Claude

- Tahap 2: kabari kalau Client ID dan Secret sudah ada di `.env` backend (isinya tidak perlu dikirim).
- Tahap 3: nama layanan email yang dipilih dan alamat pengirimnya.
- Domain final situs (mis. `orbidu.com`), untuk `BETTER_AUTH_URL`, `CORS_ORIGINS`, dan alamat callback Google.
