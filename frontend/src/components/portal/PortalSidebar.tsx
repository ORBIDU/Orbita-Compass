import { Link, NavLink, useLocation } from "react-router-dom";
import { House, LogOut } from "lucide-react";
import { PERSIAPAN_LABEL, PORTAL_NAV_AFTER, PORTAL_NAV_BEFORE, PUBLIC_NAV_AFTER, PUBLIC_NAV_BEFORE, ROUTES, type NavItem } from "@/config/navigation";
import { BRAND } from "@/config/brand";
import { HEADER_MENU, PERSIAPAN_LABELS, SIDEBAR, UI } from "@/content/common";
import { useAuth } from "@/context/AuthContext";
import { isPublicAccount } from "@/lib/account";
import { usePersiapanItems } from "@/lib/usePersiapanItems";
import Logo from "@/components/ui/Logo";

const ITEM = "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm transition-colors";
const itemClass = (active: boolean) =>
  `${ITEM} ${active ? "bg-cloud font-semibold text-orbit-1" : "font-medium text-prose hover:bg-surface-soft hover:text-space-2"}`;

function Item({ item }: { item: NavItem }) {
  const Icon = item.icon;
  const { pathname } = useLocation();
  const inSection = item.activeFor?.some((p) => pathname.startsWith(p)) ?? false;
  return (
    <NavLink to={item.to} end={item.end} className={({ isActive }) => itemClass(isActive || inSection)}>
      <Icon size={18} aria-hidden="true" className="shrink-0" />
      <span className="truncate">{item.label}</span>
    </NavLink>
  );
}

function Judul({ children }: { children: string }) {
  return <p className="px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-prose-dim">{children}</p>;
}

/**
 * Sidebar portal di laptop (≥1024px): logo, tombol ke beranda situs, menu utama,
 * kelompok Persiapan (latihan dan rasionalisasi) yang selalu terbuka, lalu Keluar.
 * Di HP dan tablet diganti BottomNav.
 */
export default function PortalSidebar({ onLogout }: { onLogout: () => void }) {
  const { user } = useAuth();
  const publik = isPublicAccount(user);
  const before = publik ? PUBLIC_NAV_BEFORE : PORTAL_NAV_BEFORE;
  const after = publik ? PUBLIC_NAV_AFTER : PORTAL_NAV_AFTER;
  const persiapan = usePersiapanItems();

  return (
    <aside className="hidden h-dvh w-[276px] shrink-0 flex-col border-r border-rim-soft bg-white lg:flex">
      <Link to={ROUTES.landing} aria-label={`${BRAND.name}, ke beranda`} className="flex h-[72px] shrink-0 items-center px-6">
        <Logo size="sm" />
      </Link>
      <nav aria-label={UI.portalMenu} className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-3 pb-4">
        <Link to={ROUTES.landing} className={itemClass(false)}>
          <House size={18} aria-hidden="true" className="shrink-0" />
          {SIDEBAR.beranda}
        </Link>
        <Judul>{SIDEBAR.menu}</Judul>
        {before.map((item) => (
          <Item key={item.to} item={item} />
        ))}
        <Judul>{PERSIAPAN_LABEL}</Judul>
        {persiapan.map((p) => {
          const Icon = p.icon;
          if (!p.to) {
            return (
              <span key={p.label} aria-disabled="true" className={`${ITEM} cursor-not-allowed font-medium text-prose-dim`}>
                <Icon size={18} aria-hidden="true" className="shrink-0" />
                <span className="truncate">{p.label}</span>
                <span className="ml-auto shrink-0 rounded-full bg-surface-track px-2 py-0.5 text-[10px] font-semibold text-prose">{PERSIAPAN_LABELS.soon}</span>
              </span>
            );
          }
          return (
            <NavLink key={p.label} to={p.to} className={({ isActive }) => itemClass(isActive)}>
              <Icon size={18} aria-hidden="true" className="shrink-0" />
              <span className="truncate">{p.label}</span>
            </NavLink>
          );
        })}
        {after.length > 0 && <Judul>{SIDEBAR.lainnya}</Judul>}
        {after.map((item) => (
          <Item key={item.to} item={item} />
        ))}
      </nav>
      <div className="shrink-0 border-t border-rim-soft p-3">
        <button type="button" onClick={onLogout} className={`${ITEM} w-full font-semibold text-alert-fg hover:bg-alert-bg`}>
          <LogOut size={18} aria-hidden="true" />
          {HEADER_MENU.logout}
        </button>
      </div>
    </aside>
  );
}
