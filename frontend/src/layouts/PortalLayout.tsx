import { lazy, Suspense, useCallback } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toDisplayUser } from "@/lib/user";
import { ROUTES } from "@/config/navigation";
import PortalHeader from "@/components/portal/PortalHeader";
import BottomNav from "@/components/portal/BottomNav";
import PortalSidebar from "@/components/portal/PortalSidebar";
import { BOTTOM_NAV_SPACE } from "@/components/portal/navStyles";
import PageLoader from "@/components/ui/PageLoader";

// Panel Mode Demo hanya ada di mode dummy. Dimuat terpisah di cabang USE_MOCK
// supaya panel dan data dummy (src/mocks/) tidak ikut di build mode backend.
const DemoModePanel = USE_MOCK ? lazy(() => import("@/components/dev/DemoModePanel")) : null;

/**
 * Kerangka semua halaman portal: laptop (≥1024px) memakai sidebar kiri dengan
 * tombol ke beranda, header tipis berisi notifikasi dan akun. HP/tablet: header
 * dengan logo, menu bawah.
 * Setiap halaman mengatur scroll-nya sendiri di dalam <main>. Kerangka memakai
 * overflow-clip (bukan hidden) supaya tidak bisa ikut tergulir oleh scrollIntoView/fokus.
 */
export default function PortalLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    logout();
    navigate(ROUTES.landing, { replace: true });
  }, [logout, navigate]);

  // RequireAuth / AdaptiveLayout memastikan user sudah ada sebelum layout ini tampil.
  if (!user) return <PageLoader fullscreen />;

  return (
    // `relative` wajib: tanpa itu elemen absolute (mis. teks sr-only) diposisikan terhadap
    // halaman, bukan kerangka ini, sehingga dokumen ikut memanjang dan bisa digulir ke area kosong.
    <div className="portal-site relative flex h-dvh overflow-clip bg-page">
      <PortalSidebar onLogout={handleLogout} />
      <div className="flex min-w-0 flex-1 flex-col overflow-clip">
      <header className="z-40 shrink-0 border-b border-rim-soft bg-white">
        <PortalHeader user={toDisplayUser(user)} onLogout={handleLogout} />
      </header>
      {/* Ruang bawah di HP supaya isi halaman tidak tertutup menu bawah. */}
      <main className={`flex min-h-0 flex-1 flex-col overflow-clip ${BOTTOM_NAV_SPACE}`}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      </div>
      <BottomNav />
      {DemoModePanel && (
        <Suspense fallback={null}>
          <DemoModePanel />
        </Suspense>
      )}
    </div>
  );
}
