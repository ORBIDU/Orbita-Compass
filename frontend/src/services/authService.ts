import type { LoginResponse, MeResponse, MeUser } from "@/types/backend";
import { withLocalProfil } from "./profileService";
import { clearToken, getToken, request, SESSION_MARKER, setToken } from "./http";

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
 * Tombol Google bisa dipakai? Mode dummy: selalu (disimulasikan, tanpa script
 * Google). Mode backend: belum, sampai `POST /auth/google` ada (API_CONTRACT
 * 19.1) dan script Google Identity Services disetujui untuk dipasang.
 */
export const GOOGLE_LOGIN_READY = USE_MOCK;

/**
 * Masuk atau daftar dengan Google (API_CONTRACT 19.1): `idToken` dari Google
 * Identity Services diverifikasi server. Akun baru selalu akun publik.
 */
export async function googleLogin(idToken: string): Promise<LoginResponse> {
  const data = USE_MOCK
    ? await (await mock()).mockGoogleLogin(idToken)
    : await request<LoginResponse>("/auth/google", { method: "POST", body: { idToken } });
  rememberSession(data);
  return data;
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
