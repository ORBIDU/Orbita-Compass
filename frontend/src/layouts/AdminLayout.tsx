import { Suspense, useCallback } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, UserPlus, Users } from "lucide-react";
import StaffHeader from "@/components/portal/StaffHeader";
import PageLoader from "@/components/ui/PageLoader";
import { BOTTOM_NAV_SPACE } from "@/components/portal/navStyles";
import { ROUTES } from "@/config/navigation";
import { ADMIN_HEADER } from "@/content/admin";
import { useAuth } from "@/context/AuthContext";
import { toDisplayUser } from "@/lib/user";

const NAV = [
  { to: ROUTES.admin, end: true, icon: LayoutDashboard, label: ADMIN_HEADER.menu.beranda },
  // "end" supaya menu Pengguna tidak ikut aktif di halaman Tambah Siswa.
  { to: ROUTES.adminPengguna, end: true, icon: Users, label: ADMIN_HEADER.menu.pengguna },
  { to: ROUTES.adminTambahSiswa, icon: UserPlus, label: ADMIN_HEADER.menu.tambah },
];

/** Kerangka portal Admin (/admin/*): header guru/admin bersama + isi halaman. */
export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    logout();
    navigate(ROUTES.landing, { replace: true });
  }, [logout, navigate]);

  if (!user) return <PageLoader fullscreen />;
  const display = toDisplayUser(user);

  return (
    <div className="relative flex h-dvh flex-col overflow-clip bg-page">
      <StaffHeader
        homeTo={ROUTES.admin}
        homeLabel={ADMIN_HEADER.homeLabel}
        menuLabel={ADMIN_HEADER.menuLabel}
        nav={NAV}
        account={{ name: user.name, initials: display.initials, avatarUrl: user.avatarUrl }}
        roleLine={ADMIN_HEADER.role}
        notificationsEmptyBody={ADMIN_HEADER.notificationsEmptyBody}
        onLogout={handleLogout}
      />
      <main className={`flex min-h-0 flex-1 flex-col overflow-clip ${BOTTOM_NAV_SPACE}`}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
