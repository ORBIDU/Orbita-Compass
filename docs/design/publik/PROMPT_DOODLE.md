# Prompt Gemini: latar doodle tepi halaman publik

Satu pola doodle yang **sama untuk semua halaman publik** (Beranda, Untuk Sekolah,
Jurusan, Kampus, Latihan Soal, Tentang Kami, FAQ), dipasang di section berlatar putih.
Halaman auth (Masuk/Daftar) dan portal tidak memakai doodle ini.

Doodle dibuat sebagai **lembar ikon terpisah** (seperti lembar ikon 3D hero Latihan Soal),
lalu Claude menyusunnya satu per satu di tepi halaman. Simpan lembarnya (latar transparan)
di `frontend/src/assets/doodle/doodle-lembar.png`. Sampai gambar ini ada, `/latihan-soal`
memakai doodle buatan kode (`components/latihan/DoodleLatar.tsx`).

## Prompt

```
Buat lembar ikon doodle untuk website edukasi siswa SMA bernama ORBIDU, bertema
antariksa dan belajar. Susun 24 doodle TERPISAH dalam grid 6 kolom × 4 baris di atas
latar putih polos, jarak antar-doodle lebar dan sama, tidak ada yang saling menempel
atau tersambung garis. Tidak ada garis penghubung, tidak ada bingkai, tidak ada pola.

Gaya seragam untuk semua doodle: gambar garis tangan (line art) sederhana dan lucu,
ketebalan garis sama sekitar 3 px, ujung garis membulat, tanpa isian warna, tanpa
bayangan, tanpa gradasi. Satu warna saja: biru #0965FA. Ukuran tampak tiap doodle
sama, menghadap lurus (tidak dimiringkan). Tanpa teks atau huruf, kecuali simbol
matematika yang disebut.

Urutan doodle (kiri ke kanan, atas ke bawah):
1. planet bercincin  2. bintang lima sudut  3. bulan sabit  4. roket kecil
5. komet  6. satelit
7. teleskop  8. bintang kelap-kelip empat sudut  9. garis orbit putus-putus dengan planet kecil
10. buku terbuka  11. pensil  12. topi wisuda
13. bohlam  14. kalkulator  15. tabung kimia  16. jam weker
17. penggaris  18. jangka (kompas gambar)
19. gedung sekolah kecil  20. simbol √x  21. simbol π  22. simbol x²
23. simbol Σ  24. simbol ∫
```

## Catatan

- Kalau ada doodle yang tersambung atau beda gaya, minta Gemini ulang dengan tambahan:
  "Setiap doodle berdiri sendiri, ketebalan garis sama persis."
- Warna samar diatur dari kode (transparansi CSS), jadi gambar boleh biru penuh.
- Jangan memakai logo, maskot, atau karakter dari situs lain.
