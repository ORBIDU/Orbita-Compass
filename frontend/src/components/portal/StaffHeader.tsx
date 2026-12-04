import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Bell, ChevronDown, LogOut, type LucideIcon } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Avatar from "@/components/ui/Avatar";
import EmptyState from "@/components/ui/EmptyState";
import { navItemClasses } from "@/components/portal/navStyles";
import StaffBottomNav from "@/components/portal/StaffBottomNav";
import { BRAND } from "@/config/brand";
import { HEADER_MENU } from "@/content/common";
import { useDismiss } from "@/lib/useDismiss";

export interface StaffNavItem {
  to: string;
  /** true untuk menu beranda supaya tidak ikut aktif di halaman turunannya. */
  end?: boolean;
  icon: LucideIcon;
  label: string;
}

interface StaffHeaderProps {
  homeTo: string;
  homeLabel: string;
  menuLabel: string;
  nav: StaffNavItem[];
  account: { name: string; initials: string; avatarUrl?: string | null; nip?: string };
  /** Baris kecil di bawah nama, mis. "Guru BK · Konselor" atau "Wali Kelas · XII IPA 1". */
  roleLine: string;
  notificationsEmptyBody: string;
  onLogout?: () => void;
}

/** Sama dengan tombol ikon di header portal siswa. */
const iconButton =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rim-soft bg-white text-space-1 transition-colors hover:bg-surface-soft";

function useDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const { pathname } = useLocation();
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close, buttonRef);
  useEffect(close, [pathname, close]);
  return { open, setOpen, ref, buttonRef, panelId };
}

/**
 * Header portal guru (Guru BK, Wali Kelas), mengikuti header portal siswa
 * (docs/design/portal/PortalHeader.dc.html): logo, menu bergaris bawah,
 * notifikasi, akun. HP/tablet (<1024px): menu pindah ke menu bawah
 * (StaffBottomNav); layout memberi ruang bawah dengan BOTTOM_NAV_SPACE.
 */
export default function StaffHeader({
  homeTo,
  homeLabel,
  menuLabel,
  nav,
  account,
  roleLine,
  notificationsEmptyBody,
  onLogout,
}: StaffHeaderProps) {
  const notif = useDropdown();
  const acc = useDropdown();

  return (
    <>
      <header className="z-40 shrink-0 border-b border-rim-soft bg-white">
        <div className="flex h-[60px] items-center gap-3 px-4 sm:gap-6 sm:px-6 lg:h-[72px] xl:gap-9 xl:px-10">
          <Link to={homeTo} aria-label={`${BRAND.name}, ${homeLabel}`} className="shrink-0 rounded-lg">
            <Logo size="sm" />
          </Link>

          <nav aria-label={menuLabel} className="hidden h-full items-stretch gap-1 lg:flex">
            {nav.map(({ to, end, icon: Icon, label }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => navItemClasses(isActive)}>
                <Icon size={18} aria-hidden="true" className="shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 xl:gap-3">
            {/* Belum ada endpoint notifikasi untuk guru, jadi tampil kosong apa adanya. */}
            <div ref={notif.ref} className="relative">
              <button
                ref={notif.buttonRef}
                type="button"
                onClick={() => notif.setOpen((v) => !v)}
                aria-expanded={notif.open}
                aria-controls={notif.panelId}
                aria-label={HEADER_MENU.notifications}
                className={iconButton}
              >
                <Bell size={20} aria-hidden="true" />
              </button>
              {notif.open && (
                <div
                  id={notif.panelId}
                  className="absolute right-0 top-full z-50 mt-2 w-[min(320px,calc(100vw-2rem))] rounded-2xl bg-white shadow-card-hover ring-1 ring-rim-soft"
                >
                  <p className="border-b border-rim-soft px-4 py-3 text-sm font-semibold text-space-2">{HEADER_MENU.notifications}</p>
                  <EmptyState icon={Bell} title={HEADER_MENU.notificationsEmpty} description={notificationsEmptyBody} className="py-8" />
                </div>
              )}
            </div>

            <div ref={acc.ref} className="relative">
              <button
                ref={acc.buttonRef}
                type="button"
                onClick={() => acc.setOpen((v) => !v)}
                aria-expanded={acc.open}
                aria-controls={acc.panelId}
                aria-label={HEADER_MENU.account(account.name)}
                className="flex items-center gap-2.5 rounded-full transition-colors hover:bg-surface-soft lg:h-12 lg:rounded-[14px] lg:border lg:border-rim-soft lg:bg-white lg:pl-1.5 lg:pr-2.5"
              >
                <Avatar src={account.avatarUrl ?? null} initials={account.initials} className="h-11 w-11 text-[13px] lg:h-9 lg:w-9" />
                <span className="hidden text-left leading-tight lg:block">
                  <span className="block max-w-[160px] truncate text-sm font-semibold text-space-2">{account.name}</span>
                  <span className="block text-xs text-prose">{roleLine}</span>
                </span>
                <ChevronDown size={16} aria-hidden="true" className="hidden text-prose lg:block" />
              </button>
              {acc.open && (
                <div
                  id={acc.panelId}
                  className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl bg-white p-2 shadow-card-hover ring-1 ring-rim-soft"
                >
                  <div className="border-b border-rim-soft px-3 pb-3 pt-2">
                    <p className="truncate text-sm font-semibold text-space-2">{account.name}</p>
                    {account.nip && <p className="text-xs text-prose">NIP. {account.nip}</p>}
                    <p className="text-xs text-prose-dim">{roleLine}</p>
                  </div>
                  <div className="mt-1 flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        acc.setOpen(false);
                        onLogout?.();
                      }}
                      className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-alert-fg transition-colors hover:bg-surface-soft"
                    >
                      <LogOut size={18} aria-hidden="true" /> {HEADER_MENU.logout}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <StaffBottomNav label={menuLabel} nav={nav} />
    </>
  );
}
