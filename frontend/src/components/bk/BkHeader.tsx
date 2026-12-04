import { LayoutDashboard, Users } from "lucide-react";
import StaffHeader from "@/components/portal/StaffHeader";
import { ROUTES } from "@/config/navigation";
import { BK_HEADER } from "@/content/bk";
import type { BkTeacherProfile } from "@/types/bk";

interface BkHeaderProps {
  guru: BkTeacherProfile;
  onLogout?: () => void;
}

const NAV = [
  { to: ROUTES.bk, end: true, icon: LayoutDashboard, label: BK_HEADER.menu.beranda },
  { to: ROUTES.bkSiswa, icon: Users, label: BK_HEADER.menu.siswa },
];

/** Header portal Guru BK (komponen bersama: StaffHeader). */
export default function BkHeader({ guru, onLogout }: BkHeaderProps) {
  return (
    <StaffHeader
      homeTo={ROUTES.bk}
      homeLabel={BK_HEADER.homeLabel}
      menuLabel={BK_HEADER.menuLabel}
      nav={NAV}
      account={guru}
      roleLine={`${BK_HEADER.role} · ${guru.jabatan || BK_HEADER.defaultJabatan}`}
      notificationsEmptyBody={BK_HEADER.notificationsEmptyBody}
      onLogout={onLogout}
    />
  );
}
