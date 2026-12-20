import { PUBLIC_PORTAL_PATHS, PUBLIC_PORTAL_PREFIXES } from "@/config/navigation";
import type { MeUser } from "@/types/backend";

/**
 * true → akun daftar sendiri di Siap SNBP publik (API_CONTRACT 19.3): tidak
 * punya data dari sekolah, jadi rapor diisi sendiri dan menu portal terbatas.
 * Selama backend belum mengirim `accountType`, semua akun dianggap akun sekolah.
 */
export function isPublicAccount(user: Pick<MeUser, "accountType"> | null | undefined): boolean {
  return user?.accountType === "PUBLIC";
}

/** Halaman portal yang boleh dibuka akun publik (garis miring di akhir diabaikan). */
export function isPublicPortalPath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PUBLIC_PORTAL_PATHS.includes(path) || PUBLIC_PORTAL_PREFIXES.some((prefix) => path.startsWith(prefix));
}

/**
 * Tujuan akun publik setelah masuk: halaman asal kalau masih boleh dibuka,
 * selain itu Dashboard. Halaman asal di luar portal (mis. /jurusan) dipakai apa adanya.
 */
export function publicTarget(from: string | undefined, portalHome: string): string {
  if (!from) return portalHome;
  const path = from.split(/[?#]/)[0];
  if (!path.startsWith(portalHome)) return from;
  return isPublicPortalPath(path) ? from : portalHome;
}
