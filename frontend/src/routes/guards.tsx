import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useStudentStatus } from "@/context/StudentStatusContext";
import { ROUTES, STAFF_HOME } from "@/config/navigation";
import PageLoader from "@/components/ui/PageLoader";
import { activationStep, fromState, portalTarget } from "@/lib/activation";
import { isPublicAccount, isPublicPortalPath, publicTarget } from "@/lib/account";
import { isMemberPath } from "@/lib/memberGate";
import { UI } from "@/content/common";
import type { Role } from "@/types/backend";

/**
 * Halaman yang wajib login. Belum login → ke /masuk, lalu kembali ke halaman
 * asal. Akun yang belum aktivasi (password awal, belum ada persetujuan) selalu
 * diarahkan ke /aktivasi dulu.
 */
export function RequireAuth() {
  const { status, user } = useAuth();
  const location = useLocation();
  if (status === "loading") return <PageLoader fullscreen label={UI.loadingApp} />;
  // Halaman asal ikut ?query (mis. ?tab=performance), supaya kembali ke tempat yang sama.
  const from = location.pathname + location.search;
  if (status === "guest") return <Navigate to={ROUTES.masuk} replace state={{ from }} />;
  if (activationStep(user) && location.pathname !== ROUTES.aktivasi) {
    return <Navigate to={ROUTES.aktivasi} replace state={{ from }} />;
  }
  // Akun guru/admin yang membuka portal siswa (/portal/*) dialihkan ke portalnya sendiri.
  const staffHome = user ? STAFF_HOME[user.role] : undefined;
  if (staffHome) return <Navigate to={staffHome} replace />;
  // Akun publik Siap SNBP hanya membuka Dashboard, Siap SNBP, Prestasi, dan Profil (SPEK bagian 12).
  if (isPublicAccount(user) && location.pathname.startsWith(ROUTES.portal) && !isPublicPortalPath(location.pathname)) {
    return <Navigate to={ROUTES.portal} replace />;
  }
  return <Outlet />;
}

/**
 * Halaman situs publik yang wajib login (Eksplor Jurusan, dan nanti Kampus,
 * Rasionalisasi, Latihan Soal, Akunku; SPEK bagian 13). Tamu diarahkan ke
 * Daftar (kebanyakan pengunjung belum punya akun; dari sana ada tautan Masuk),
 * lalu kembali ke halaman ini. Semua peran yang sudah masuk boleh membuka.
 */
export function RequireMember() {
  const { status, user } = useAuth();
  const location = useLocation();
  if (status === "loading") return <PageLoader fullscreen label={UI.loadingApp} />;
  const from = location.pathname + location.search;
  if (status === "guest") return <Navigate to={ROUTES.daftar} replace state={{ from }} />;
  if (activationStep(user)) return <Navigate to={ROUTES.aktivasi} replace state={{ from }} />;
  return <Outlet />;
}

/**
 * Halaman Masuk. Satu-satunya tempat yang menentukan tujuan setelah berhasil
 * masuk (form tidak berpindah sendiri, supaya tidak saling balapan).
 */
export function GuestOnly() {
  const { status, user } = useAuth();
  const { status: studentStatus, ready } = useStudentStatus();
  const location = useLocation();

  if (status === "loading") return <PageLoader fullscreen label={UI.loadingApp} />;
  if (status === "authenticated") {
    const from = fromState(location.state);
    if (activationStep(user)) return <Navigate to={ROUTES.aktivasi} replace state={{ from }} />;
    // Guru/admin ke portalnya sendiri; halaman asal dipakai hanya kalau masih di portal itu.
    const staffHome = user ? STAFF_HOME[user.role] : undefined;
    if (staffHome) {
      const ownPortal = from && (from === staffHome || from.startsWith(`${staffHome}/`));
      return <Navigate to={from && (ownPortal || isMemberPath(from)) ? from : staffHome} replace />;
    }
    // Akun publik tidak memakai status siswa (tidak ada Analisis Potensi): langsung ke Dashboard.
    if (isPublicAccount(user)) return <Navigate to={publicTarget(from, ROUTES.portal)} replace />;
    if (user?.role === "STUDENT" && !ready) return <PageLoader fullscreen label={UI.preparingPortal} />;
    return <Navigate to={portalTarget(studentStatus, from)} replace />;
  }
  return <Outlet />;
}

/**
 * Guard portal satu peran (Wali Kelas, Guru BK, Admin).
 * - Belum login → /masuk (membawa state.from), belum aktivasi → /aktivasi.
 * - Peran lain → kembali ke portalnya sendiri.
 */
function RequireRole({ role }: { role: Role }) {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status === "loading") return <PageLoader fullscreen label={UI.loadingApp} />;
  const from = location.pathname + location.search;
  if (status === "guest") return <Navigate to={ROUTES.masuk} replace state={{ from }} />;
  if (activationStep(user)) return <Navigate to={ROUTES.aktivasi} replace state={{ from }} />;
  if (user?.role !== role) {
    return <Navigate to={(user && STAFF_HOME[user.role]) || ROUTES.portal} replace />;
  }
  return <Outlet />;
}

export const RequireWali = () => <RequireRole role="WALI_KELAS" />;
export const RequireBk = () => <RequireRole role="BK_TEACHER" />;
export const RequireAdmin = () => <RequireRole role="ADMIN" />;
