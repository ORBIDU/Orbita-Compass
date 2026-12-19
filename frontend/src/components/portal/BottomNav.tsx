import { useCallback, useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { MOBILE_NAV, PERSIAPAN_ICON, PERSIAPAN_LABEL, PUBLIC_NAV_AFTER, PUBLIC_NAV_BEFORE, ROUTES, type NavItem } from "@/config/navigation";
import { useAuth } from "@/context/AuthContext";
import { isPublicAccount } from "@/lib/account";
import BottomSheet from "@/components/ui/BottomSheet";
import PersiapanList from "./PersiapanList";
import { BOTTOM_NAV_CLASS, bottomItemClass, bottomPillClass } from "./navStyles";
import { UI } from "@/content/common";

const itemClass = bottomItemClass;
const pillClass = bottomPillClass;

/**
 * Menu bawah portal untuk HP dan tablet (<1024px), sesuai
 * docs/design/portal/Portal-Dashboard-HP.dc.html. "Persiapan" membuka
 * bottom sheet berisi pilihan ujian.
 */
export default function BottomNav() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  // Akun daftar mandiri: Dashboard, Persiapan, Prestasi, Profil. Akun sekolah: 4 menu + Persiapan di ujung.
  const publicAccount = isPublicAccount(user);
  const before: NavItem[] = publicAccount ? PUBLIC_NAV_BEFORE : MOBILE_NAV;
  const after: NavItem[] = publicAccount ? PUBLIC_NAV_AFTER : [];
  const [sheetOpen, setSheetOpen] = useState(false);
  const persiapanActive = pathname.startsWith(ROUTES.persiapan);
  const PersiapanIcon = PERSIAPAN_ICON;

  // BottomSheet sendiri yang mengembalikan fokus ke tombol Persiapan.
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  // Tutup sheet saat pindah halaman (mis. setelah memilih Siap SNBT).
  useEffect(() => setSheetOpen(false), [pathname]);

  const renderLink = (item: NavItem) => {
    const Icon = item.icon;
    const inSection = item.activeFor?.some((p) => pathname.startsWith(p)) ?? false;
    return (
      <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => itemClass(isActive || inSection)}>
        {({ isActive }) => (
          <>
            <span className={pillClass(isActive || inSection)}>
              <Icon size={20} aria-hidden="true" />
            </span>
            <span className="max-w-full truncate px-0.5">{item.label}</span>
          </>
        )}
      </NavLink>
    );
  };

  return (
    <>
      <nav
        aria-label={UI.portalMenu}
        data-bottom-nav
        className={BOTTOM_NAV_CLASS}
      >
        <div className={`grid h-[68px] ${publicAccount ? "grid-cols-4" : "grid-cols-5"}`}>
          {before.map(renderLink)}
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            aria-current={persiapanActive ? "page" : undefined}
            className={itemClass(persiapanActive)}
          >
            <span className={pillClass(persiapanActive)}>
              <PersiapanIcon size={20} aria-hidden="true" />
            </span>
            <span className="max-w-full truncate px-0.5">{PERSIAPAN_LABEL}</span>
          </button>
          {after.map(renderLink)}
        </div>
      </nav>
      {sheetOpen && <PersiapanSheet onClose={closeSheet} />}
    </>
  );
}

/** Bottom sheet pilihan Persiapan. */
function PersiapanSheet({ onClose }: { onClose: () => void }) {
  return (
    <BottomSheet title={PERSIAPAN_LABEL} onClose={onClose}>
      <div className="flex flex-col gap-1">
        <PersiapanList />
      </div>
    </BottomSheet>
  );
}
