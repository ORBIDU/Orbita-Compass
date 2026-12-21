// Pengaturan lapisan data, dibaca dari file .env (lihat .env.example).

/*
 * Saklar mode dummy: `USE_MOCK` (true → semua service memakai data dummy dari
 * src/mocks/, tanpa backend). Tidak diekspor dari sini: nilainya konstanta
 * global yang diisi vite.config.js (`define`) dari VITE_USE_MOCK, dan
 * dideklarasikan di src/vite-env.d.ts. Dengan begitu cabang dummy dibuang
 * dari build mode backend. Kode dari src/mocks/ hanya boleh dimuat lewat
 * import() di dalam cabang USE_MOCK, jangan diimpor di bagian atas file.
 */

export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL ||
  "/api/v1";

/** Handler Better Auth di backend (/api/auth), dipakai untuk login Google. */
export const AUTH_HANDLER_URL: string = API_BASE_URL.replace(/\/v1\/?$/, "/auth");

/**
 * Kunci localStorage penanda sudah masuk. Mode dummy: berisi token tiruan. Mode backend: hanya
 * penanda (SESSION_MARKER); sesi aslinya cookie httpOnly dari Better Auth yang tidak bisa dibaca
 * JavaScript, jadi tidak bisa dicuri lewat XSS.
 */
export const TOKEN_KEY = "orbidu_token";

/**
 * Scan foto rapor (API_CONTRACT bagian 21). Mode dummy: simulasi. Mode backend: baru tampil
 * kalau VITE_RAPOR_SCAN=true, yaitu setelah endpoint POST /rapor/scan tersedia.
 */
export const RAPOR_SCAN_TERSEDIA: boolean = USE_MOCK || import.meta.env.VITE_RAPOR_SCAN === "true";

/**
 * Soal latihan dari server (API_CONTRACT bagian 22): acak, tidak mengulang soal yang sudah
 * dijawab, ditambah soal AI kalau stok habis. Hanya mode backend, setelah endpoint-nya terpasang.
 */
export const LATIHAN_DARI_SERVER: boolean = !USE_MOCK && import.meta.env.VITE_LATIHAN_SERVER === "true";
