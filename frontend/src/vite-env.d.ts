/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** "true" → pakai data dummy dari src/mocks/ */
  readonly VITE_USE_MOCK?: string;
  readonly VITE_API_BASE_URL?: string;
  /** "true" → tombol Google tampil di mode backend (setelah GOOGLE_CLIENT_ID diisi di backend). */
  readonly VITE_GOOGLE_LOGIN?: string;
  /** "true" → tombol scan foto rapor tampil di mode backend (butuh POST /rapor/scan). */
  readonly VITE_RAPOR_SCAN?: string;
  /** "true" → soal latihan mode backend diambil dari server (POST /ptn/practice/start, API_CONTRACT bagian 22). */
  readonly VITE_LATIHAN_SERVER?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/**
 * true → mode dummy (VITE_USE_MOCK=true). Diganti teks saat build oleh
 * vite.config.js (`define`), lihat catatan di src/services/config.ts.
 */
declare const USE_MOCK: boolean;
