import { LayoutDashboard, Users } from "lucide-react";
import StaffHeader from "@/components/portal/StaffHeader";
import { ROUTES } from "@/config/navigation";
import { WALI_HEADER } from "@/content/wali";
import type { WaliTeacherProfile } from "@/types/wali";

interface WaliHeaderProps {
  wali: WaliTeacherProfile;
  onLogout?: () => void;
}

const NAV = [
  { to: ROUTES.walikelas, end: true, icon: LayoutDashboard, label: WALI_HEADER.menu.beranda },
  { to: ROUTES.walikelasSiswa, icon: Users, label: WALI_HEADER.menu.siswa },
];

/** Header portal Wali Kelas (komponen bersama: StaffHeader). */
export default function WaliHeader({ wali, onLogout }: WaliHeaderProps) {
  return (
    <StaffHeader
      homeTo={ROUTES.walikelas}
      homeLabel={WALI_HEADER.homeLabel}
      menuLabel={WALI_HEADER.menuLabel}
      nav={NAV}
      account={wali}
      roleLine={wali.kelas ? `${WALI_HEADER.role} · ${wali.kelas}` : WALI_HEADER.role}
      notificationsEmptyBody={WALI_HEADER.notificationsEmptyBody}
      onLogout={onLogout}
    />
  );
}
