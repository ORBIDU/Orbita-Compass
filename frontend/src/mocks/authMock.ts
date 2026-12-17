import type { LoginResponse, LoginUser, MeResponse } from "@/types/backend";
import { ApiError } from "@/services/http";
import { AKTIVASI } from "@/content/auth";
import { addStudentAccount, findAccountByEmail, mockTokenFor, updateAccount, type MockAccount } from "./db";
import { buildProfileDetail, requireAccount } from "./studentMock";
import { delay } from "@/lib/delay";

function toLoginUser(account: MockAccount): LoginUser {
  return {
    id: account.id,
    email: account.email,
    name: account.name,
    role: account.role,
    avatarUrl: account.avatarUrl,
    profile: account.profile,
  };
}

/** Tiruan POST /auth/login. */
export async function mockLogin(email: string, password: string): Promise<LoginResponse> {
  await delay(500);
  if (!email || !password) throw new ApiError(400, "Email dan password wajib diisi.");
  const account = findAccountByEmail(email);
  if (!account || account.password !== password) throw new ApiError(401, "Email atau password salah.");
  return { message: "Login successful", token: mockTokenFor(account.id), user: toLoginUser(account) };
}

/** Tiruan POST /auth/signup (pendaftaran mandiri siswa). */
export async function mockSignup(input: {
  name: string;
  email: string;
  password: string;
  schoolName?: string;
  grade?: number | null;
  city?: string;
  parentConsent: boolean;
  termsAccepted: boolean;
}): Promise<LoginResponse> {
  await delay(500);
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim();
  if (!name || !email || !input.password) throw new ApiError(400, "Nama, email, dan password wajib diisi.");
  if (findAccountByEmail(email)) throw new ApiError(409, "Email ini sudah dipakai akun lain.");
  if (!input.parentConsent || !input.termsAccepted) throw new ApiError(400, "Kedua persetujuan wajib dicentang.");
  const now = new Date().toISOString();
  const account = addStudentAccount({
    name,
    email,
    password: input.password,
    schoolName: input.schoolName?.trim() || null,
    grade: input.grade ?? null,
    city: input.city?.trim() || null,
    mustChangePassword: false,
    parentConsentAt: now,
    termsAcceptedAt: now,
    // Daftar sendiri = akun publik Siap SNBP (API_CONTRACT 19.2–19.3): portal ringan, rapor diisi sendiri.
    accountType: "PUBLIC",
  });
  return { message: "Registration successful", token: mockTokenFor(account.id), user: toLoginUser(account) };
}

/** Akun Google contoh untuk simulasi tombol Google di mode dummy. */
const GOOGLE_DEMO = { email: "siswa.google@gmail.com", name: "Salsa Ramadhani" };

/**
 * Tiruan POST /auth/google (API_CONTRACT 19.1). Tidak ada Google sungguhan:
 * `idToken` diabaikan dan yang masuk selalu akun Google contoh. Akun baru
 * dibuat tanpa kelas, sekolah, kota, dan persetujuan, jadi aktivasi akun
 * publik ("Lengkapi datamu" lalu persetujuan) bisa dicoba.
 */
export async function mockGoogleLogin(idToken: string): Promise<LoginResponse> {
  await delay(700);
  if (!idToken) throw new ApiError(400, "Token Google tidak ada.");
  const account =
    findAccountByEmail(GOOGLE_DEMO.email) ??
    addStudentAccount({
      name: GOOGLE_DEMO.name,
      email: GOOGLE_DEMO.email,
      // Akun Google tidak punya password; nilai acak supaya tidak bisa dipakai di form Masuk.
      password: crypto.randomUUID(),
      schoolName: null,
      grade: null,
      city: null,
      mustChangePassword: false,
      accountType: "PUBLIC",
    });
  return { message: "Login successful", token: mockTokenFor(account.id), user: toLoginUser(account) };
}

/** Tiruan GET /auth/me. */
export async function mockMe(token: string | null): Promise<MeResponse> {
  await delay(200);
  const account = requireAccount(token);
  return {
    user: {
      id: account.id,
      email: account.email,
      name: account.name,
      role: account.role,
      avatarUrl: account.avatarUrl,
      createdAt: account.createdAt,
      updatedAt: account.updatedAt,
      profile: buildProfileDetail(account),
      mustChangePassword: account.mustChangePassword ?? false,
      parentConsentAt: account.parentConsentAt ?? null,
      termsAcceptedAt: account.termsAcceptedAt ?? null,
      accountType: account.accountType ?? "SCHOOL",
    },
  };
}

/**
 * Tiruan POST /auth/first-password (API_CONTRACT 14.2): mengganti password
 * awal dari admin. Hanya boleh selama `mustChangePassword` masih true.
 */
export async function mockSetFirstPassword(token: string | null, newPassword: string): Promise<void> {
  await delay(500);
  const account = requireAccount(token);
  if (!account.mustChangePassword) throw new ApiError(409, "Password awal sudah pernah diganti.");
  if (account.password === newPassword) throw new ApiError(400, AKTIVASI.errors.sameAsInitial);
  updateAccount(account.id, (a) => {
    a.password = newPassword;
    a.mustChangePassword = false;
  });
}

/**
 * Tiruan POST /auth/consent (API_CONTRACT 2.4). Waktu tiap persetujuan diisi
 * "server", bukan dikirim browser. Persetujuan yang sudah ada tidak ditimpa.
 */
export async function mockSaveConsents(token: string | null, consent: { parent: boolean; terms: boolean }): Promise<void> {
  await delay(400);
  const account = requireAccount(token);
  if (!consent.parent || !consent.terms) throw new ApiError(400, "Kedua persetujuan wajib dicentang.");
  const now = new Date().toISOString();
  updateAccount(account.id, (a) => {
    a.parentConsentAt = a.parentConsentAt ?? now;
    a.termsAcceptedAt = a.termsAcceptedAt ?? now;
  });
}
