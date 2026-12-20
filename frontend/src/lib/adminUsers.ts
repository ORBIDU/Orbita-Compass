import type { AdminUser } from "@/types/admin";

/**
 * Akun belum aktivasi: masih memakai password awal, atau siswa yang belum
 * menyetujui Syarat & Ketentuan (API_CONTRACT 2.4 dan 14.2).
 */
export function isPendingActivation(u: AdminUser): boolean {
  if (u.mustChangePassword) return true;
  return u.role === "STUDENT" && !u.termsAcceptedAt;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (v: string) => EMAIL_RE.test(v.trim());
