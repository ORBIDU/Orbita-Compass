import type { MeUser } from "@/types/backend";
import { NICKNAME_MAX, type ProfilView, type SchoolProfile } from "@/types/profil";
import { EMPTY_SCHOOL_PROFILE } from "@/data/profilKosong";
import { getToken, request } from "./http";

// Mode dummy: dimuat hanya di cabang USE_MOCK, jadi tidak ikut di build mode backend.
const mock = () => import("@/mocks/profilMock");

// Profil siswa (API_CONTRACT bagian 13). Data diri akun sekolah diisi pihak kurikulum
// sekolah dan hanya dibaca siswa. Akun publik mengisi kelas, sekolah, dan kota sendiri.
// Nama panggilan, foto, dan ganti password tersimpan langsung di backend.

export async function getProfil(user: MeUser): Promise<ProfilView> {
  const base = {
    name: user.name,
    email: user.email,
    grade: user.profile?.grade ?? null,
    schoolName: user.profile?.schoolName?.trim() || null,
  };
  if (USE_MOCK) {
    const data = await (await mock()).mockGetProfil(getToken());
    return { ...base, ...data, savedOnServer: true, canChangePassword: true };
  }
  const school: SchoolProfile = structuredClone(EMPTY_SCHOOL_PROFILE);
  school.address.city = user.profile?.city?.trim() || null;
  return {
    ...base,
    school,
    nickname: user.profile?.nickname ?? null,
    avatarUrl: user.avatarUrl ?? null,
    parentConsentAt: user.parentConsentAt ?? undefined,
    savedOnServer: true,
    canChangePassword: user.hasPassword !== false,
    googleLinked: user.googleLinked ?? false,
    hasPassword: user.hasPassword ?? true,
  };
}

export async function setNickname(_userId: string, nickname: string): Promise<void> {
  const value = nickname.trim().slice(0, NICKNAME_MAX);
  if (USE_MOCK) return (await mock()).mockSetNickname(getToken(), value);
  await request("/profile/nickname", { method: "PUT", body: { nickname: value } });
}

/** `dataUrl` = gambar yang sudah dikecilkan (lib/avatar.ts). null = hapus foto. */
export async function setAvatar(_userId: string, dataUrl: string | null): Promise<void> {
  if (USE_MOCK) return (await mock()).mockSetAvatar(getToken(), dataUrl);
  if (dataUrl === null) {
    await request("/profile/avatar", { method: "DELETE" });
    return;
  }
  await request("/profile/avatar", { method: "POST", body: { avatarUrl: dataUrl } });
}

export async function changePassword(current: string, next: string): Promise<void> {
  if (USE_MOCK) return (await mock()).mockChangePassword(getToken(), current, next);
  await request("/auth/password", { method: "PUT", body: { currentPassword: current, newPassword: next } });
}

/** Dipertahankan agar pemanggil lama (authService.getMe) tidak perlu diubah. */
export function withLocalProfil(user: MeUser): MeUser {
  return user;
}

/**
 * Akun publik Siap SNBP mengisi kelas, sekolah, dan kota sendiri (API_CONTRACT
 * 19.4). Backend mengizinkan field ini khusus akun berjenis PUBLIC.
 */
export async function savePublicProfile(input: { grade: number; schoolName: string | null; city: string | null }): Promise<void> {
  if (USE_MOCK) return (await mock()).mockSavePublicProfile(getToken(), input);
  await request("/profile", { method: "PUT", body: input });
}
