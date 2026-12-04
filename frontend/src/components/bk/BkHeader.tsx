import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Bell, ChevronDown, LayoutDashboard, LogOut, Users } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Avatar from "@/components/ui/Avatar";
import EmptyState from "@/components/ui/EmptyState";
import { navItemClasses } from "@/components/portal/navStyles";
import { ROUTES } from "@/config/navigation";
import { BRAND } from "@/config/brand";
import { HEADER_MENU } from "@/content/common";
import { BK_HEADER } from "@/content/bk";
import { useDismiss } from "@/lib/useDismiss";
import type { BkTeacherProfile } from "@/types/bk";

interface BkHeaderProps {
  guru: BkTeacherProfile;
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

const NAV = [
  { to: ROUTES.bk, end: true, icon: LayoutDashboard, label: BK_HEADER.menu.beranda },
  { to: ROUTES.bkSiswa, end: false, icon: Users, label: BK_HEADER.menu.siswa },
];

/**
 * Header portal Guru BK, mengikuti header portal siswa
 * (docs/design/portal/PortalHeader.dc.html): logo, menu bergaris bawah,
 * notifikasi, akun. Menu BK hanya dua, jadi di HP tetap di header (ikon saja).
 */
export default function BkHeader({ guru, onLogout }: BkHeaderProps) {
  const notif = useDropdown();
  const acc = useDropdown();
  const jabatan = guru.jabatan || BK_HEADER.defaultJabatan;

  return (
    <header className="z-40 shrink-0 border-b border-rim-soft bg-white">
      <div className="flex h-[60px] items-center gap-3 px-4 sm:gap-6 sm:px-6 lg:h-[72px] xl:gap-9 xl:px-10">
        <Link to={ROUTES.bk} aria-label={`${BRAND.name}, ke beranda Guru BK`} className="shrink-0 rounded-lg">
          <Logo size="sm" />
        </Link>

        <nav aria-label={BK_HEADER.menuLabel} className="flex h-full items-stretch gap-1">
          {NAV.map(({ to, end, icon: Icon, label }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => navItemClasses(isActive)}>
              <Icon size={18} aria-hidden="true" className="shrink-0" />
              <span className="sr-only sm:not-sr-only">{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:gap-3">
          {/* Belum ada endpoint notifikasi Guru BK, jadi tampil kosong apa adanya. */}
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
                <EmptyState
                  icon={Bell}
                  title={HEADER_MENU.notificationsEmpty}
                  description={BK_HEADER.notificationsEmptyBody}
                  className="py-8"
                />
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
              aria-label={HEADER_MENU.account(guru.name)}
              className="flex items-center gap-2.5 rounded-full transition-colors hover:bg-surface-soft lg:h-12 lg:rounded-[14px] lg:border lg:border-rim-soft lg:bg-white lg:pl-1.5 lg:pr-2.5"
            >
              <Avatar src={guru.avatarUrl ?? null} initials={guru.initials} className="h-11 w-11 text-[13px] lg:h-9 lg:w-9" />
              <span className="hidden text-left leading-tight lg:block">
                <span className="block max-w-[160px] truncate text-sm font-semibold text-space-2">{guru.name}</span>
                <span className="block text-xs text-prose">
                  {BK_HEADER.role} · {jabatan}
                </span>
              </span>
              <ChevronDown size={16} aria-hidden="true" className="hidden text-prose lg:block" />
            </button>
            {acc.open && (
              <div
                id={acc.panelId}
                className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl bg-white p-2 shadow-card-hover ring-1 ring-rim-soft"
              >
                <div className="border-b border-rim-soft px-3 pb-3 pt-2">
                  <p className="truncate text-sm font-semibold text-space-2">{guru.name}</p>
                  {guru.nip && <p className="text-xs text-prose">NIP. {guru.nip}</p>}
                  <p className="text-xs text-prose-dim">
                    {BK_HEADER.role} · {jabatan}
                  </p>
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
  );
}
