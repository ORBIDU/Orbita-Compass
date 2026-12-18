import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { ROUTES, STAFF_HOME } from "@/config/navigation";
import { isPublicAccount } from "@/lib/account";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Id section beranda yang bisa dituju lewat tombol atau /#id. */
export type LandingSection = "masalah" | "tenang" | "rasionalisasi" | "jurusan" | "contoh-soal";

/**
 * Tujuan tombol-tombol beranda (SPEK bagian 13). Tamu diajak daftar gratis.
 * Siswa yang sudah login langsung ke halaman portal terkait.
 */
export function useLandingNav() {
  const { status, user } = useAuth();
  const loggedIn = status === "authenticated";
  /** Akun sekolah (siswa): semua fitur portal terbuka. */
  const schoolStudent = loggedIn && user?.role === "STUDENT" && !isPublicAccount(user);
  const portalTo = (user && STAFF_HOME[user.role]) || ROUTES.portal;
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  const scrollTo = useCallback(
    (id: LandingSection | "top") => {
      // Dari halaman lain: pindah ke beranda dulu, LandingPage yang akan scroll.
      if (pathname !== ROUTES.landing) {
        navigate(id === "top" ? ROUTES.landing : `${ROUTES.landing}#${id}`);
        return;
      }
      const behavior = reduced ? "auto" : "smooth";
      if (id === "top") {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
    },
    [navigate, pathname, reduced],
  );

  return {
    loggedIn,
    portalTo,
    scrollTo,
    /** Preview Rasionalisasi SNBP: tamu daftar dulu, siswa ke Siap SNBP, guru/admin ke portalnya. */
    snbpTo: !loggedIn ? ROUTES.daftar : user?.role === "STUDENT" ? ROUTES.persiapanSnbp : portalTo,
    /** Tamu: setelah daftar/masuk langsung dibawa ke Rasionalisasi SNBP. */
    snbpState: !loggedIn ? { from: ROUTES.persiapanSnbp } : undefined,
    /**
     * Preview Latihan Soal: tamu daftar dulu, akun sekolah ke latihan SNBT.
     * null → akun daftar mandiri (halaman Latihan Soal menyusul di 12E).
     */
    latihanTo: !loggedIn ? ROUTES.daftar : schoolStudent ? ROUTES.persiapanUjian("snbt") : null,
  };
}
