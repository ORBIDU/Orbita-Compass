import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, LayoutGrid, LogOut } from "lucide-react";
import { ROUTES } from "@/config/navigation";
import { HEADER } from "@/content/landing";
import { HEADER_MENU } from "@/content/common";
import { useAuth } from "@/context/AuthContext";
import { toDisplayUser } from "@/lib/user";
import { useDismiss } from "@/lib/useDismiss";
import Avatar from "@/components/ui/Avatar";

const ITEM = "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors hover:bg-surface-soft";

/** Keluar dari situs publik: kembali ke beranda (halaman wajib login tidak bisa dibuka lagi). */
function useLogout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  return useCallback(() => {
    logout();
    navigate(ROUTES.landing, { replace: true });
  }, [logout, navigate]);
}

/**
 * Menu akun di navbar situs publik setelah masuk (pojok kanan): avatar dan nama,
 * lalu pilihan Dashboard (portal sesuai peran) dan Keluar. Akunku menyusul di 12F.
 */
export default function PublicAccountMenu({ portalTo }: { portalTo: string }) {
  const { user } = useAuth();
  const onLogout = useLogout();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const { pathname } = useLocation();
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close, buttonRef);
  useEffect(close, [pathname, close]);

  if (!user) return null;
  const u = toDisplayUser(user);

  return (
    <div ref={ref} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={HEADER_MENU.account(u.name)}
        className="flex h-12 items-center gap-2 rounded-full border border-rim-soft bg-white pl-1.5 pr-3 transition-colors hover:bg-surface-soft"
      >
        <Avatar src={u.avatarUrl} initials={u.initials} className="h-9 w-9 text-[13px]" />
        <span className="hidden max-w-[120px] truncate text-sm font-semibold text-space-2 xl:block">{u.name}</span>
        <ChevronDown size={16} aria-hidden="true" className="text-prose" />
      </button>
      {open && (
        <div id={panelId} className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl bg-white p-2 shadow-card-hover ring-1 ring-rim-soft">
          <div className="border-b border-rim-soft px-3 pb-3 pt-2">
            <p className="truncate text-sm font-semibold text-space-2">{u.name}</p>
            {u.kelas && <p className="text-xs text-prose">{u.kelas}</p>}
            <p className="truncate text-xs text-prose-dim">{u.email}</p>
          </div>
          <div className="mt-1 flex flex-col">
            <Link to={portalTo} className={`${ITEM} text-space-1`}>
              <LayoutGrid size={18} aria-hidden="true" /> {HEADER.dashboard}
            </Link>
            <button type="button" onClick={onLogout} className={`${ITEM} text-alert-fg`}>
              <LogOut size={18} aria-hidden="true" /> {HEADER_MENU.logout}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** Versi panel menu HP: tombol Dashboard dan Keluar. */
export function PublicAccountLinks({ portalTo }: { portalTo: string }) {
  const onLogout = useLogout();
  return (
    <>
      <Link to={portalTo} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-orbit text-sm font-semibold text-white">
        <LayoutGrid size={18} aria-hidden="true" /> {HEADER.dashboard}
      </Link>
      <button type="button" onClick={onLogout} className="flex h-12 w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-rim text-sm font-semibold text-alert-fg">
        <LogOut size={18} aria-hidden="true" /> {HEADER_MENU.logout}
      </button>
    </>
  );
}
