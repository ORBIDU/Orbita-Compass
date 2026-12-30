import type { LoginResponse, MeResponse, MeUser } from "@/types/backend";
import { withLocalProfil } from "./profileService";
import { ROUTES } from "@/config/navigation";
import { AUTH_HANDLER_URL } from "./config";
import { ApiError, clearToken, getToken, request, SESSION_MARKER, setToken } from "./http";

// Mode dummy: dimuat hanya di cabang USE_MOCK, jadi tidak ikut di build mode backend.
const mock = () => import("@/mocks/authMock");

export interface SignupInput {
  name: string;
  email: string;
  password: string;
  schoolName?: string;
  grade?: number | null;
  city?: string;
  termsAccepted: boolean;
}

/** Mode dummy menyimpan token tiruan; mode backend hanya penanda karena sesinya cookie httpOnly. */
function rememberSession(data: LoginResponse): void {
  setToken(USE_MOCK && data.token ? data.token : SESSION_MARKER);
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const data = USE_MOCK
    ? await (await mock()).mockLogin(email, password)
    : await request<LoginResponse>("/auth/login", { method: "POST", body: { email, password } });
  rememberSession(data);
  return data;
}

export async function signup(input: SignupInput): Promise<LoginResponse> {
  const data = USE_MOCK
    ? await (await mock()).mockSignup(input)
    : await request<LoginResponse>("/auth/signup", { method: "POST", body: input });
  rememberSession(data);
  return data;
}

/**
 * Tombol Google bisa dipakai? Mode dummy: selalu (disimulasikan). Mode backend: kalau
 * VITE_GOOGLE_LOGIN=true, yaitu setelah GOOGLE_CLIENT_ID diisi di backend (API_CONTRACT 20.7).
 */
export const GOOGLE_LOGIN_READY = USE_MOCK || import.meta.env.VITE_GOOGLE_LOGIN === "true";

/** Mode dummy: masuk sebagai akun Google contoh (API_CONTRACT 19.1). */
export async function googleLogin(idToken: string): Promise<LoginResponse> {
  if (!USE_MOCK) throw new ApiError(400, "Login Google di mode backend memakai startGoogleRedirect().");
  const data = await (await mock()).mockGoogleLogin(idToken);
  rememberSession(data);
  return data;
}

const PENDING_GOOGLE_CONSENT_KEY = "orbidu_pending_google_consent";

/**
 * Mode backend: minta alamat halaman masuk Google ke Better Auth, lalu pindah ke sana. Setelah
 * memilih akun, Google → backend (cookie sesi dibuat) → kembali ke /masuk?google=ok, atau
 * /masuk?google=gagal&error=... kalau gagal. Lihat takeGoogleReturn().
 */
export async function startGoogleRedirect(options?: { consentAccepted?: boolean }): Promise<void> {
  const back = `${window.location.origin}${ROUTES.masuk}`;
  const consentParam = options?.consentAccepted ? "&consent=1" : "";
  if (options?.consentAccepted) {
    try {
      sessionStorage.setItem(PENDING_GOOGLE_CONSENT_KEY, "1");
    } catch {
      /* abaikan jika sessionStorage diblokir */
    }
  }
  let url: string | undefined;
  try {
    const res = await fetch(`${AUTH_HANDLER_URL}/sign-in/social`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider: "google", callbackURL: `${back}?google=ok${consentParam}`, errorCallbackURL: `${back}?google=gagal` }),
    });
    url = res.ok ? ((await res.json()) as { url?: string }).url : undefined;
  } catch {
    throw new ApiError(0, "Tidak bisa terhubung ke server.");
  }
  if (!url) throw new ApiError(500, "Login Google belum bisa dipakai.");
  window.location.assign(url);
}

/**
 * Mode backend: tautkan akun Google ke akun yang sedang login (halaman Profil)
 * lewat Better Auth `/api/auth/link-social`. Email Google wajib sama dengan email akun.
 */
export async function startGoogleLinkRedirect(): Promise<void> {
  const back = `${window.location.origin}${ROUTES.profil}`;
  let url: string | undefined;
  try {
    const res = await fetch(`${AUTH_HANDLER_URL}/link-social`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider: "google", callbackURL: `${back}?google=terhubung`, errorCallbackURL: `${back}?google=gagal` }),
    });
    url = res.ok ? ((await res.json()) as { url?: string }).url : undefined;
  } catch {
    throw new ApiError(0, "Tidak bisa terhubung ke server.");
  }
  if (!url) throw new ApiError(500, "Tautkan akun Google belum bisa dipakai.");
  window.location.assign(url);
}

/** Lepas tautan akun Google dari akun yang sedang login (hanya jika masih punya password). */
export async function unlinkGoogleAccount(): Promise<void> {
  await request("/auth/google", { method: "DELETE" });
}

/** Hasil kembali dari Google; dibaca sekali saat aplikasi dibuka (StrictMode memanggil dua kali). */
let googleReturn: { error: string | null; consentAccepted: boolean } | undefined;

/**
 * Dipanggil sekali saat aplikasi dibuka. Berhasil → simpan penanda masuk supaya sesi dari cookie
 * dicek. Gagal → kode error Better Auth (mis. "account_not_linked"). Parameter dihapus dari alamat.
 */
export function takeGoogleReturn(): string | null {
  if (googleReturn) return googleReturn.error;
  googleReturn = { error: null, consentAccepted: false };
  if (USE_MOCK) return null;
  const params = new URLSearchParams(window.location.search);
  const result = params.get("google");
  if (!result) return null;
  if (result === "ok") {
    setToken(SESSION_MARKER);
    let storedConsent = false;
    try {
      storedConsent = sessionStorage.getItem(PENDING_GOOGLE_CONSENT_KEY) === "1";
      sessionStorage.removeItem(PENDING_GOOGLE_CONSENT_KEY);
    } catch {
      /* abaikan */
    }
    googleReturn.consentAccepted = params.get("consent") === "1" || storedConsent;
  } else {
    googleReturn.error = params.get("error") || "unknown";
    try {
      sessionStorage.removeItem(PENDING_GOOGLE_CONSENT_KEY);
    } catch {
      /* abaikan */
    }
  }
  params.delete("google");
  params.delete("error");
  params.delete("consent");
  const query = params.toString();
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`);
  return googleReturn.error;
}

/** true sekali jika pengguna baru kembali dari Google setelah mencentang persetujuan di /daftar. */
export function consumeGoogleConsentAccepted(): boolean {
  if (!googleReturn?.consentAccepted) return false;
  googleReturn.consentAccepted = false;
  return true;
}

/**
 * Login pertama: ganti password awal dari admin (API_CONTRACT 14.2). Hanya
 * dipanggil kalau `/auth/me` mengirim `mustChangePassword: true`.
 */
export async function setFirstPassword(newPassword: string): Promise<void> {
  if (USE_MOCK) return (await mock()).mockSetFirstPassword(getToken(), newPassword);
  await request("/auth/first-password", { method: "POST", body: { newPassword } });
}

/**
 * Simpan persetujuan Syarat & Ketentuan dan Kebijakan Privasi (API_CONTRACT 2.4).
 * Persetujuan orang tua/wali tidak lagi diminta. Waktunya dicatat server.
 */
export async function saveConsents(consent: { terms: boolean }): Promise<void> {
  if (USE_MOCK) return (await mock()).mockSaveConsents(getToken(), consent);
  await request("/auth/consent", { method: "POST", body: { termsAccepted: consent.terms } });
}

/** Data user yang sedang login, beserta profil lengkapnya. */
export async function getMe(): Promise<MeUser> {
  const data = USE_MOCK ? await (await mock()).mockMe(getToken()) : await request<MeResponse>("/auth/me");
  // Backend ikut mengirim passwordHash; dibuang di sini agar tidak pernah tersimpan di state.
  const { passwordHash: _passwordHash, ...user } = data.user as MeUser & { passwordHash?: string };
  // Mode backend: nama panggilan dan foto masih disimpan di browser (API_CONTRACT 13.3).
  return withLocalProfil(user);
}

export function hasToken(): boolean {
  return getToken() !== null;
}

/**
 * Keluar. Penanda di browser dihapus dulu supaya tampilan langsung keluar; mode backend juga
 * menghapus sesi di server (Better Auth) beserta cookie-nya.
 */
export function logout(): void {
  clearToken();
  if (!USE_MOCK) request("/auth/logout", { method: "POST" }).catch(() => {});
}
