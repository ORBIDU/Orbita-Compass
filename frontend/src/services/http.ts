import { API_BASE_URL, TOKEN_KEY } from "./config";

// ─── Token ───────────────────────────────────────────────────────────────────
// Mode backend: sesi ada di cookie httpOnly (Better Auth) yang dikirim browser
// otomatis. localStorage hanya menyimpan SESSION_MARKER sebagai penanda "sudah
// masuk" (supaya sesi dicek ulang saat halaman dibuka). Mode dummy: token tiruan.
// localStorage bisa gagal (mode private, penyimpanan diblokir), jadi selalu
// dibungkus try/catch. Kalau gagal, pengguna cukup login ulang.

export const SESSION_MARKER = "cookie";

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string): void {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    /* abaikan */
  }
}

export function clearToken(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* abaikan */
  }
}

// ─── Error ───────────────────────────────────────────────────────────────────

/**
 * Error dari lapisan data. `message` selalu berbahasa Indonesia dan aman
 * ditampilkan ke siswa. `status` 0 berarti server tidak bisa dihubungi.
 */
export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }

  get isNetworkError(): boolean {
    return this.status === 0;
  }

  /** Sesi berakhir (token kedaluwarsa atau tidak valid). Lihat SESSION_EXPIRED_EVENT. */
  get isUnauthorized(): boolean {
    return this.status === 401;
  }
}

// ─── Sesi berakhir ───────────────────────────────────────────────────────────

/**
 * Dikirim ke `window` saat request dengan token ditolak karena sesi berakhir.
 * Token sudah dihapus; AuthContext lalu logout dan menampilkan
 * SESSION_EXPIRED_MESSAGE di halaman Masuk, dan RequireAuth membawa siswa ke
 * /masuk lalu kembali ke halaman tadi setelah masuk lagi.
 */
export const SESSION_EXPIRED_EVENT = "orbidu:session-expired";
export const SESSION_EXPIRED_MESSAGE = "Sesimu sudah berakhir. Silakan masuk lagi.";

// Backend mengirim 403 (bukan 401) untuk token kedaluwarsa (API_CONTRACT 2.6).
const EXPIRED_TOKEN_ERRORS = new Set(["Access token required", "Invalid or expired token"]);

// Pesan backend masih berbahasa Inggris; diterjemahkan di sini.
const MESSAGE_ID: Record<string, string> = {
  "Invalid credentials": "Email atau password salah.",
  "Email and password are required": "Email dan password wajib diisi.",
  "Akun ini terdaftar lewat Google. Silakan masuk dengan Google.": "Akun ini terdaftar lewat Google. Silakan masuk dengan Google.",
  "Password sekarang salah": "Password sekarang salah.",
  "Password baru minimal 8 karakter": "Password baru minimal 8 karakter.",
  "Password baru tidak boleh sama dengan password lama": "Password baru harus berbeda dari password lama.",
  "Data rapor tidak valid": "Data rapor belum valid. Periksa semester dan rentang nilai (0–100).",
  "Nilai rapor akun sekolah dikelola oleh pihak sekolah": "Nilai rapor akun sekolah dikelola oleh pihak sekolah.",
  "Kelas harus 10, 11, atau 12": "Kelas harus 10, 11, atau 12.",
  "Kampus target tidak ditemukan": "Kampus target tidak ditemukan.",
  "Program studi target tidak ditemukan": "Program studi target tidak ditemukan.",
  "Program studi tidak sesuai dengan kampus target": "Program studi tidak sesuai dengan kampus target.",
  "Foto harus berupa gambar PNG/JPEG/WebP atau tautan HTTP(S) yang valid": "Foto harus berupa gambar PNG/JPEG/WebP yang valid.",
  "Akun Google tidak bisa dilepas karena akun ini belum memiliki password.": "Akun Google tidak bisa dilepas karena akun ini belum memiliki password.",
  "Too many attempts": "Terlalu banyak percobaan. Tunggu beberapa saat lalu coba lagi.",
  "Kamu tidak dapat mengubah peran akunmu sendiri": "Kamu tidak dapat mengubah peran akunmu sendiri.",
  "Profile not found": "Profil siswa belum ada.",
  "Student profile not found": "Profil siswa belum ada.",
  // Portal Admin (API_CONTRACT bagian 16)
  "User with this email already exists": "Email ini sudah dipakai akun lain.",
  "Email and name are required": "Nama dan email wajib diisi.",
  "Email, password, and name are required": "Nama, email, dan password wajib diisi.",
  "Password minimal 8 karakter dan mengandung huruf serta angka": "Password minimal 8 karakter, campuran huruf dan angka.",
  "Invalid role": "Peran tidak dikenal.",
  "Array of students is required": "Daftar siswa masih kosong.",
};

function fallbackMessage(status: number): string {
  if (status === 401) return SESSION_EXPIRED_MESSAGE;
  if (status === 403) return "Kamu tidak punya akses ke bagian ini.";
  if (status === 404) return "Data yang dicari tidak ditemukan.";
  if (status === 413) return "Ukuran data terlalu besar.";
  if (status === 429) return "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.";
  if (status >= 500) return "Server sedang bermasalah. Coba lagi sebentar lagi.";
  return "Terjadi kesalahan. Coba lagi.";
}

const SCAN_ERROR_CODES = new Set([
  "INVALID_SEMESTER",
  "INVALID_MIME_TYPE",
  "INVALID_IMAGE",
  "IMAGE_TOO_LARGE",
  "SCAN_NOT_CONFIGURED",
  "SCAN_UNAVAILABLE",
  "UNREADABLE_IMAGE",
  "UPSTREAM_RATE_LIMITED",
  "RATE_LIMITED",
  "INVALID_STATE_KEY",
  "INVALID_STATE_DATA",
  "STATE_TOO_LARGE",
]);

// ─── Request ─────────────────────────────────────────────────────────────────

type QueryValue = string | number | undefined | null;

/** Menyusun query string dan melewati nilai kosong. */
export function toQuery(params: Record<string, QueryValue>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") search.set(key, String(value));
  }
  const query = search.toString();
  return query ? `?${query}` : "";
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
}

/**
 * GET yang sama (alamat dan token sama) yang masih berjalan cukup dikirim
 * sekali; pemanggil berikutnya menunggu hasil yang sama (P1 audit). Ini bukan
 * cache: setelah selesai, request berikutnya dikirim ulang.
 */
const inFlight = new Map<string, Promise<unknown>>();

export async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const method = options.method ?? "GET";
  if (method !== "GET") return send<T>(endpoint, options);
  const key = `${getToken() ?? ""} ${endpoint}`;
  const running = inFlight.get(key);
  // Salinan untuk pemanggil kedua dst., supaya tidak saling mengubah data yang sama.
  if (running) return running.then((data) => structuredClone(data) as T);
  const promise = send<T>(endpoint, options).finally(() => inFlight.delete(key));
  inFlight.set(key, promise);
  return promise;
}

async function send<T>(endpoint: string, { method = "GET", body }: RequestOptions): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token && USE_MOCK) headers.Authorization = `Bearer ${token}`;

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      // Kirim cookie sesi Better Auth (juga saat frontend dan backend beda port di dev).
      credentials: "include",
    });
  } catch {
    throw new ApiError(0, "Tidak bisa terhubung ke server. Periksa koneksimu atau coba lagi nanti.");
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    /* respons tanpa JSON */
  }

  if (!response.ok) {
    const errBody = data as { error?: string; code?: string } | null;
    const raw = errBody?.error ?? "";
    const code = errBody?.code ?? "";
    // Sesi berakhir hanya kalau tadi sudah masuk (login dengan password
    // salah juga 401, tetapi belum ada penanda masuk).
    if (token && (response.status === 401 || EXPIRED_TOKEN_ERRORS.has(raw))) {
      clearToken();
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
      throw new ApiError(401, SESSION_EXPIRED_MESSAGE);
    }
    const safePassThrough = raw && SCAN_ERROR_CODES.has(code) ? raw : null;
    throw new ApiError(response.status, MESSAGE_ID[raw] ?? safePassThrough ?? fallbackMessage(response.status));
  }

  return data as T;
}
