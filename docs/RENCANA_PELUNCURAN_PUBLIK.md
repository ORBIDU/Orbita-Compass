# Rencana Peluncuran Publik ORBIDU (draf kesepakatan)

Status: **✅ Disetujui Maulana (17 Desember 2026).** Ringkasan keputusan dan tahapan kerja sudah dipindah ke `docs/SPEK_SISWA.md` bagian 13 (Fase 12). Kebutuhan backend ada di `docs/API_CONTRACT.md` bagian 20. Dokumen ini menyimpan alasan dan detailnya.

Ditulis 17 Desember 2026.

---

## 1. Tujuan

Sambil menunggu instrumen dari tim (soal tes minat bakat dan rumus rasionalisasi), ORBIDU dikenalkan dulu ke umum. Siapa pun bisa membuka `orbidu.com`, melihat preview fitur di beranda, lalu mendaftar untuk memakai fitur gratisnya. Produk utama untuk sekolah (Compass, Action Plan, portal BK/Wali Kelas) **belum diluncurkan**.

Tujuan bisnisnya: membangun nama dan jumlah pengguna dulu sebelum menjual ke sekolah. Jumlah pendaftar juga bisa dipakai untuk usulan hibah.

## 2. Domain

### ✅ Diputuskan (17 Desember 2026, Maulana): semuanya di `orbidu.com`, tanpa subdomain

Subdomain `siap-snbp.orbidu.com` **tidak dibuat**. Satu alamat, satu nama: ORBIDU.

Alasannya:
- Orang cukup mengingat satu alamat.
- Pengunjung dari Google terkumpul di satu tempat.
- Saat produk untuk sekolah rilis, tidak ada pengguna yang perlu pindah alamat.
- Tidak perlu pengaturan DNS dan sertifikat tambahan.

Ini mengubah keputusan 16 Desember (`SPEK_SISWA.md` bagian 12). Yang tetap sama: satu aplikasi, satu backend, satu database, satu akun.

**Dampak ke kode yang sudah ada:** "mode situs" (`frontend/src/config/site.ts`, `VITE_SITE=snbp`) dan landing terpisah `/siap-snbp` tidak dibutuhkan lagi. Isinya yang bagus (penjelasan rasionalisasi, contoh hasil, FAQ singkat) dilebur ke beranda `orbidu.com`, lalu mode situs dihapus supaya kodenya tidak membingungkan (tahap 12A).

## 3. Alur pengguna

### ✅ Diputuskan (17 Desember 2026, Maulana)

```
Buka orbidu.com
  → Beranda: preview fitur + Berita (terbuka untuk semua)
  → Daftar / Masuk (email atau Google)
  → Pakai fitur lengkap: Eksplor Jurusan, Eksplor Kampus,
    Rasionalisasi SNBP, Latihan Soal, Akunku
```

### 3.1 Terbuka tanpa login
| Bagian | Isi |
|---|---|
| **Berita & Info** | **Terbuka semua**: daftar artikel dan isi lengkapnya |
| Preview Jurusan (beranda) | **6 jurusan populer**, lalu tombol "Lihat semua jurusan" yang mengarah ke Masuk/Daftar |
| Preview Kampus (beranda) | **6 kampus** (nama, provinsi, jenis, akreditasi), lalu tombol "Lihat semua kampus" yang mengarah ke Masuk/Daftar |
| Preview Rasionalisasi SNBP | Penjelasan singkat dan contoh tampilan hasil (berlabel "Contoh tampilan") |
| Preview Latihan Soal | 1 contoh soal yang bisa dijawab langsung, lengkap dengan pembahasannya |
| Tentang Kami, FAQ, Untuk Sekolah | Halaman informasi |

Kenapa 6: di desktop tampil 2 baris × 3 kartu, di HP 6 kartu masih nyaman digeser. Cukup untuk memberi gambaran tanpa membuka semuanya.

Karena berita terbuka, artikel bisa muncul di hasil pencarian Google. Ini bagus untuk mendatangkan pengunjung baru.

### 3.2 Setelah login
| Fitur | Keterangan |
|---|---|
| **Eksplor Jurusan** | Semua jurusan. Sekarang `/jurusan` terbuka tanpa login, nanti wajib login |
| **Eksplor Kampus** (baru) | Semua kampus dengan pencarian dan filter, lalu detail kampus beserta prodi dan daya tampung SNBP |
| **Rasionalisasi SNBP** | Isi rapor semester 1–5, prestasi, dan pilihan prodi, lalu lihat hasilnya |
| **Latihan Soal** | Latihan SNBT, TKA, dan SKD. Riwayat dan akurasi tersimpan |
| **Akunku** | Data diri, rapor, prestasi, hasil rasionalisasi terakhir, dan riwayat latihan |

Setelah login atau daftar, pengguna dikembalikan ke halaman yang tadi ingin dibuka.

### 3.3 Belum dibuka (hanya untuk sekolah, nanti)
Tes minat bakat, ORBIDU Compass, Analisis Potensi, Action Plan, Beasiswa, Tryout, portal Guru BK, Wali Kelas, dan Admin. Di situs cukup dijelaskan di halaman **Untuk Sekolah** dengan tombol **Berlangganan** (WhatsApp), tanpa gembok di banyak tempat.

## 4. Tampilan

### ✅ Diputuskan (17 Desember 2026, Maulana): tetap tampilan situs publik
Sebelum dan sesudah login, pengguna tetap merasa berada di situs `orbidu.com` yang sama.

- **Navbar sebelum login:** Beranda, Berita, Jurusan, Kampus, Untuk Sekolah, FAQ. Di kanan ada tombol Masuk dan Daftar. Menu Jurusan dan Kampus tetap tampil, tetapi mengarah ke Masuk supaya orang tahu fiturnya ada.
- **Navbar setelah login:** Beranda, Berita, Jurusan, Kampus, Rasionalisasi SNBP, Latihan Soal. Di kanan ada foto/nama pengguna dengan menu kecil (Akunku, Keluar).
- Di HP: menu bawah seperti portal sekarang, tapi dengan gaya situs publik.
- Komponen dari Fase 11 dipakai ulang: isian rapor (`RaporEditor`), panel prestasi, kartu hasil (`ChoiceResultCard`), serta alur Daftar dan Aktivasi.
- Portal ringan akun publik dari Fase 11D (Dashboard, Siap SNBP, Prestasi, dan Profil di dalam portal) **diganti** halaman-halaman di tampilan publik. Portal siswa tetap dipakai untuk akun sekolah.

### Usulan alamat halaman
| Alamat | Halaman | Login? |
|---|---|---|
| `/` | Beranda dengan preview | Tidak |
| `/berita`, `/berita/:slug` | Berita dan isi artikel | Tidak |
| `/tentang-kami`, `/faq`, `/untuk-sekolah` | Halaman informasi | Tidak |
| `/masuk`, `/daftar`, `/aktivasi` | Masuk, daftar, lengkapi data | Tidak |
| `/jurusan`, `/jurusan/:slug` | Eksplor Jurusan | Ya |
| `/kampus`, `/kampus/:id` | Eksplor Kampus | Ya |
| `/rasionalisasi` | Rasionalisasi SNBP | Ya |
| `/latihan-soal` | Latihan Soal | Ya |
| `/akun` | Akunku | Ya |

## 5. Detail fitur

### 5.1 Daftar dan Masuk: email dan Google, dengan Better Auth

#### ✅ Diputuskan (17 Desember 2026, Maulana): daftar bisa dengan email dan password **atau** akun Google
Usulan Maulana: memakai **Better Auth**. Jawabannya: **bisa.**

**Setup Better Auth ditunda** (keputusan Maulana). Sampai itu dikerjakan:
- Daftar dan masuk memakai endpoint yang sudah ada (`POST /auth/signup`, `POST /auth/login`).
- Tombol "Lanjut dengan Google" hanya tampil di mode dummy, seperti sekarang (`GOOGLE_LOGIN_READY`).
- Semua pemanggilan login lewat `frontend/src/services/authService.ts`, jadi saat pindah ke Better Auth halaman tidak perlu diubah.

Better Auth adalah library login untuk TypeScript yang bisa dipasang di Express dan memakai Prisma, sama dengan backend kita.

**Yang didapat:**
- Masuk dengan Google.
- Daftar dan masuk dengan email/password.
- Lupa password (reset lewat email).
- Verifikasi email.
- Pembatasan percobaan login (rate limit).

Semua itu sekarang masih ada di daftar kebutuhan (`API_CONTRACT.md` 2.5 dan bagian 19), jadi tidak perlu dibuat satu per satu.

**Yang perlu diubah:**
| Bagian | Sekarang | Dengan Better Auth |
|---|---|---|
| Cara login | Token JWT buatan sendiri (berlaku 7 hari) | Sesi Better Auth (cookie). Cocok karena frontend dan backend satu alamat |
| Tabel database | `User` dengan `passwordHash` | `User` ditambah tabel `Session`, `Account`, `Verification`. Password pindah ke `Account` |
| Pengecekan login di backend | Middleware `authenticateToken` | Diganti pengecekan sesi Better Auth. Peran (`role`) dan `accountType` tetap disimpan di `User` |
| Akun yang sudah ada | Password di-hash dengan bcrypt | Better Auth bisa diatur tetap memakai bcrypt, jadi akun lama dan akun demo tetap bisa masuk |
| Google | Rencana lama: script Google di frontend + `google-auth-library` di backend | Login Google lewat alur Better Auth. Script Google di frontend tidak diperlukan |
| Frontend | `authService.ts` memanggil `/auth/login` dan lain-lain | `authService.ts` memanggil endpoint Better Auth. Halaman tidak berubah karena semua lewat service |

**Saran:** kalau mau pindah ke Better Auth, sekarang adalah waktu yang paling murah karena belum ada pengguna asli. Setelah rilis, memindahkan akun yang sudah ada lebih repot.

**Syarat:**
- Ini perubahan di backend, jadi **perlu persetujuan Naufal** dan dikerjakan olehnya.
- Di frontend, library `better-auth` (bagian client) boleh dipasang atau tidak. Tanpa library pun service bisa memanggil endpoint-nya langsung. Keputusan memasang library ditanyakan dulu sebelum dikerjakan.
- Yang perlu disiapkan: Google OAuth Client ID dan Client Secret (dari Google Cloud Console), serta layanan pengirim email untuk reset password dan verifikasi.

### 5.2 Rasionalisasi SNBP
- Rapor semester 1–5 diisi sendiri, ditandai "Diisi sendiri".
- Data prodi dan daya tampung SNBP 2026 dari data tim (bagian 6).
- ✅ **Sistemnya dibuat dulu, nilainya menyusul** (keputusan Maulana, 17 Desember 2026). Alur lengkap dibuat sekarang: isi rapor, isi prestasi, pilih kampus dan prodi dari data tim, lalu halaman hasil. Data prediksi nilai dan rumusnya dimasukkan belakangan tanpa mengubah halaman.
- Selama nilai dan rumus belum ada, hasil memakai simulasi yang sudah ada (`frontend/src/data/snbpEngine.ts`) dengan label "Versi uji coba" yang jelas. Prediksi nilai per prodi tidak ditampilkan sebagai angka pasti.
- Catatan "Ini estimasi, bukan jaminan" selalu tampil.

### 5.3 Latihan Soal
- Kunci jawaban tidak pernah dikirim ke browser sebelum jawaban dikumpulkan. Penilaian dilakukan di server.
- Contoh soal di beranda (tanpa login) diambil dari soal yang memang disiapkan sebagai contoh. Kunci dan pembahasannya boleh ikut karena soalnya terbuka untuk umum.

### 5.4 Berita & Info

#### ✅ Diputuskan (17 Desember 2026, Maulana): terbuka untuk semua, berisi informasi terkini
- Isinya informasi terkini seputar seleksi masuk kampus. Sumber utamanya pengumuman resmi SNPMB.
- Ditulis ulang oleh tim dengan bahasa sendiri yang santai untuk siswa SMA, lalu diberi tautan "Sumber: SNPMB" ke halaman aslinya. **Tidak menyalin utuh** teks atau gambar dari situs lain.
- Setiap artikel mencantumkan tanggal terbit dan tanggal diperbarui, karena info seleksi sering berubah.
- Tahap awal: artikel disimpan sebagai file teks di `frontend/src/content/berita/`. Menambah artikel berarti menambah file dan build ulang. Tanpa library CMS baru.
- Tahap berikutnya: endpoint `GET /news` dan halaman admin untuk menulis artikel, supaya tim tidak perlu developer.

### 5.5 Eksplor Kampus
- ✅ **Semua jenis kampus langsung di rilis pertama** (keputusan Maulana, 17 Desember 2026): PTN Akademik, PTN Vokasi, PTKIN, PTS, Kedinasan, dan Luar Negeri.
- Data dari spreadsheet "Data Univ Orbidu" (bagian 6).
- Daftar kampus: pencarian nama, filter jenis dan provinsi/negara.
- Isi detail kampus mengikuti data yang tersedia per jenis. Bagian yang datanya tidak ada tidak ditampilkan (tanpa angka atau teks pengganti palsu).

| Jenis | Yang tampil di detail |
|---|---|
| PTN Akademik, PTN Vokasi, PTKIN | Akreditasi, provinsi, bentuk, situs PMB, prodi dengan jenjang, daya tampung SNBP 2026, dan tanda portofolio |
| PTS | Akreditasi, provinsi, bentuk, situs, prodi dengan jenjang |
| Kedinasan | Instansi, lokasi, situs, jurusan dengan jenjang dan prospek karier. Kuota belum ada |
| Luar Negeri (Asia) | Peringkat dunia, lokasi, situs, prodi |
| Luar Negeri (lainnya) | Peringkat dunia, lokasi, situs |

- Prediksi nilai per prodi **belum ditampilkan** (lihat 5.2).
- **Sumber data sementara:** spreadsheet diubah menjadi file JSON di `frontend/src/data/kampus/`, dipakai juga di mode backend sampai endpoint kampus dari Naufal siap (aturan `src/data/`). File dimuat hanya saat halaman Kampus dibuka, supaya beranda tetap ringan. Setelah endpoint siap, cukup `frontend/src/services/` yang diganti.

## 6. Data dari tim

### 6.1 Spreadsheet "Data Univ Orbidu"
Sumber yang tertulis: `snpmb.id/snbp/daya-tampung-snbp`.

| Sheet | Isi | Jumlah |
|---|---|---|
| PTN | ID, akreditasi, nama, jenis, bentuk, provinsi, jumlah prodi, situs PMB | **146 kampus**: 76 PTN Akademik, 44 PTN Vokasi, 26 PTKIN |
| Prodi PTN Akademik / Vokasi / PTKIN | ID prodi, nama prodi, jenjang, **daya tampung SNBP 2026**, portofolio | **5.158 prodi** (4.017 + 874 + 267) |
| PTS + Prodi PTS | ID, akreditasi, nama, jenis, bentuk, provinsi, situs; prodi dan jenjang | ±850 kampus, ±2.900 prodi (perkiraan dari jumlah baris) |
| SEKDIN | Sekolah kedinasan, instansi, lokasi, situs, jurusan, jenjang, prospek karier | Kolom kuota masih kosong |
| PTLN ASIA, PTLN, Prodi PTLN ASIA | Kampus luar negeri, peringkat dunia, lokasi, situs | — |

**Penilaian:** data ini jauh lebih baik dari data backend sekarang. Data backend hanya berisi 93 PTN dengan akreditasi "Unggul" semua, dan setiap kampus diberi 15 prodi yang sama dengan angka acak. **Data backend diganti sepenuhnya dengan spreadsheet ini.**

**Catatan kerapian sebelum diimpor:**
- Ada nama dengan baris baru tersisa (mis. "INSTITUT TEKNOLOGI BJ. HABIBIE SULAWESI SELATAN" dan "UNIVERSITAS MUSAMUS MERAUKE").
- Ada spasi di ujung nama provinsi dan jenis (mis. "PTN Vokasi ").
- Penulisan akreditasi campuran: "Unggul", "Baik Sekali", "Baik", "A", "B", dan "Terakreditasi". Biarkan sesuai sumber, tetapi tampilkan apa adanya tanpa diubah ke skala lain.
- Ada salah ketik nama prodi (mis. "PENDIDKAN GURU SEKOLAH DASAR").
- Tidak ada kolom kota, hanya provinsi. Tampilan memakai provinsi.
- ID seperti `U1` dan `U1001` adalah ID buatan tim, bukan kode resmi SNPMB. Boleh dipakai sebagai ID di ORBIDU.

### 6.2 Spreadsheet "Prediksi Nilai SNBP"
Isinya sama dengan sheet prodi PTN di atas, ditambah kolom **Sumber 1, Sumber 2, Sumber 3, dan Rata-Rata** (perkiraan nilai rapor per prodi, mis. 86,45). Sheet: PTN Akademik, PTN Vokasi, PTKIN.

Yang perlu dijelaskan tim sebelum dipakai (bagian 10):
- "Sumber 1–3" itu apa? Kalau berasal dari situs atau bimbel lain, apakah boleh ditampilkan atau dipakai?
- Beberapa prodi punya Rata-Rata walaupun ketiga sumbernya kosong ("—"), mis. U76033 Konservasi Hutan (82,57). Angka itu dari mana?
- PTN Vokasi sering hanya punya satu sumber. Apakah tetap dipakai?

Data ini kemungkinan besar menjadi bahan rumus rasionalisasi, jadi pembahasannya digabung dengan rumus nanti.

### 6.3 Data lain
| Data | Kondisi |
|---|---|
| Katalog jurusan (deskripsi) | 45 jurusan di `frontend/src/data/jurusan.ts`. Sudah dipakai di Eksplor Jurusan |
| Bank soal | 1.051 soal di backend (SNBT 266, TKA 675, SKD 110), dengan pembahasan dan sumber (mis. "CAT SKD Kedinasan BKN"). Bisa dipakai **setelah** hak pakai soalnya dicek |
| Rumus rasionalisasi di backend | Rumus sementara. Kalau siswa belum memilih target, backend mengisi "Universitas Indonesia" dan "Ilmu Komputer" sendiri. Isian otomatis ini harus dihapus karena termasuk data palsu |

### 6.4 Perubahan tabel database (dikerjakan Naufal)
Tabel `University` dan `Major` sekarang tidak cukup untuk menampung data tim:

| Data tim | Tabel sekarang | Perlu |
|---|---|---|
| Provinsi | Hanya ada `city` | Kolom `province` |
| Bentuk (Universitas/Institut/Politeknik), situs PMB | Tidak ada | Kolom `form`, `website` |
| Jenis PTS, Kedinasan, luar negeri | `type` berupa teks bebas | Nilai baku: PTN Akademik, PTN Vokasi, PTKIN, PTS, Kedinasan, Luar Negeri |
| Kedinasan: instansi; prodi: prospek karier | Tidak ada | Kolom `agency` (kampus), `careerProspect` (prodi) |
| Luar negeri: peringkat dunia, negara | Tidak ada | Kolom `worldRank`, `country` |
| Jenjang prodi (S1, D3, D4) | Tidak ada | Kolom `level` |
| Portofolio | Tidak ada | Kolom `portfolio` |
| Daya tampung SNBP 2026 | `capacitySnbp` | Ditambah tahunnya, mis. `snbpYear` |
| Rumpun Saintek/Soshum, akreditasi prodi | `category` dan `accreditation` wajib diisi | Dibuat opsional karena datanya tidak ada |
| Prediksi nilai | `passingGrade` | Menunggu kejelasan sumber (6.2) |

## 7. Endpoint

### Sudah ada dan bisa dipakai
| Method | URL | Untuk |
|---|---|---|
| POST | `/api/v1/auth/signup`, `/api/v1/auth/login` | Daftar dan masuk (diganti kalau pindah ke Better Auth) |
| GET | `/api/v1/auth/me` | Data akun yang login |
| POST | `/api/v1/auth/consent` | Persetujuan orang tua/wali dan S&K |
| GET, POST | `/api/v1/rapor` | Rapor (perlu tambahan, lihat API_CONTRACT 19.5) |
| POST, DELETE | `/api/v1/achievements`, `/api/v1/achievements/:id` | Prestasi |
| GET | `/api/v1/ptn/universities`, `/api/v1/ptn/majors` | Kampus dan prodi (isinya diganti data tim) |
| GET | `/api/v1/ptn/practice/blueprints` | Daftar subtes |
| GET | `/api/v1/ptn/practice/questions` | Soal (sudah tanpa kunci jawaban) |
| POST | `/api/v1/ptn/practice/submit` | Kirim jawaban (wajib login) |

### Perlu dibuat atau diubah Naufal
Yang sudah tercatat di `docs/API_CONTRACT.md` bagian 19 tetap berlaku: jenis akun `PUBLIC` (19.3), simpan kelas/sekolah/kota (19.4), rapor per semester (19.5), dan rasionalisasi (19.6). Bagian 19.1 (Google) dan 19.7 (deploy subdomain) diperbarui mengikuti rencana ini.

Tambahan baru (dicatat di `API_CONTRACT.md` setelah rencana ini disetujui):
1. **Better Auth** (5.1): email/password, Google, lupa password, verifikasi email, dan rate limit.
2. **Impor data tim** (6.1) dan perubahan tabel (6.4). Data acak yang lama dihapus.
3. **Daftar kampus** dengan pencarian, filter jenis dan provinsi, serta halaman (pagination): `GET /ptn/universities?q=&type=&province=&page=`.
4. **Detail kampus** beserta prodinya: `GET /ptn/universities/:id`.
5. **Riwayat latihan:** `GET /practice/history` untuk halaman Akunku.
6. **Berita (tahap berikutnya):** `GET /news` dan `GET /news/:slug`.
7. **Keamanan:**
   - `POST /ptn/practice/generate-ai` wajib login dengan peran admin. Sekarang terbuka, sehingga siapa pun bisa menghabiskan kuota Gemini.
   - `/bk/*` wajib peran guru BK.

Catatan: kewajiban login untuk Jurusan dan Kampus adalah pilihan produk, bukan pengamanan data. Data itu tidak rahasia, jadi endpoint-nya boleh tetap terbuka.

## 8. Tahapan kerja (usulan Fase 12)

- **12A — Beranda dan navigasi baru:**
  - Beranda `orbidu.com` dengan preview 6 jurusan, 6 kampus, rasionalisasi, contoh soal, dan berita terbaru.
  - Navbar sebelum dan sesudah login, serta menu bawah HP.
  - Isi landing Siap SNBP dilebur ke beranda, lalu mode situs `snbp` dan route `/siap-snbp` dihapus.
- **12B — Gerbang login:** Jurusan, Kampus, Rasionalisasi, Latihan Soal, dan Akunku wajib login, lalu kembali ke halaman asal setelah masuk atau daftar.
- **12C — Berita & Info:** `/berita` dan `/berita/:slug`, terbuka untuk semua. Isi awal dari 3–5 artikel tim.
- **12D — Eksplor Kampus (baru) dan Eksplor Jurusan:**
  - Spreadsheet tim diubah menjadi JSON di `frontend/src/data/kampus/` (semua jenis), sekalian dirapikan (spasi, baris baru).
  - Daftar dan detail kampus sesuai tabel di 5.5. Jurusan terhubung ke Kampus.
- **12E — Latihan Soal:** `/latihan-soal` sesuai desain `docs/design/publik/`, riwayat tersimpan.
- **12F — Rasionalisasi SNBP dan Akunku:** alur Siap SNBP dari portal ringan dipindah ke tampilan publik. Pilihan kampus dan prodi memakai data tim. Hasil masih simulasi berlabel "Versi uji coba".
- **12G — Sambungkan backend:** data kampus dan endpoint di bagian 7 begitu siap dari Naufal. Better Auth, prediksi nilai, dan rumus menyusul.
- **12H — Finishing:**
  - Cek tampilan di 360px, 768px, dan 1440px.
  - Build dengan `VITE_USE_MOCK=false`, lalu pastikan tidak ada file `src/mocks/` di hasil build.

12A–12F bisa dikerjakan sekarang dengan mode dummy, tanpa menunggu backend dan rumus.

## 9. Wajib beres sebelum diumumkan ke umum

- [ ] Halaman Syarat & Ketentuan dan Kebijakan Privasi (pengguna banyak yang di bawah umur).
- [ ] Data tim (6.1) sudah diimpor dan data acak lama dihapus.
- [ ] Rumus rasionalisasi disetujui tim, atau rasionalisasi ditahan dulu.
- [ ] Hak pakai bank soal dan sumber prediksi nilai dicek.
- [ ] Login (Better Auth atau yang sekarang) sudah punya rate limit dan lupa password.
- [ ] Celah keamanan ditutup (bagian 7 nomor 7, dan `BACKEND_MAP.md` bagian 6).
- [ ] Nomor WhatsApp, email, dan media sosial resmi di `frontend/src/config/brand.ts`.
- [ ] Gambar pratinjau link (`og:image` 1200×630) dan `og:url` di `frontend/index.html`. Lebih penting lagi sekarang karena artikel berita akan dibagikan.
- [ ] Teks situs tidak menjanjikan fitur yang belum dibuka.

## 10. Pertanyaan

Sudah terjawab (17 Desember 2026):
- ~~Domain~~ ✅ `orbidu.com`, tanpa subdomain.
- ~~Tampilan~~ ✅ tetap tampilan publik, dan portal ringan diganti.
- ~~Fitur tanpa login~~ ✅ preview di beranda. Berita terbuka semua.
- ~~Preview jurusan~~ ✅ sebagian, sisanya setelah login (usulan: 6 jurusan).
- ~~Berita~~ ✅ informasi terkini, sumber utama SNPMB.
- ~~Cara daftar~~ ✅ email/password dan Google. Usulan memakai Better Auth.
- ~~Data prodi~~ ✅ ada di spreadsheet tim (bagian 6).

- ~~Better Auth~~ ✅ setup ditunda. Sementara memakai login yang sudah ada.
- ~~Prediksi nilai~~ ✅ sistemnya dibuat dulu, nilai dan rumus menyusul.
- ~~Cakupan Eksplor Kampus~~ ✅ semua jenis kampus langsung.

Ditunda (dibahas saat waktunya, bukan penghalang Fase 12):
- Kapan Better Auth dipasang, dan apakah Naufal setuju (5.1).
- Asal "Sumber 1–3" di prediksi nilai, boleh tidaknya ditampilkan, dan asal Rata-Rata yang sumbernya kosong (6.2). Dibahas bersama rumus rasionalisasi.
