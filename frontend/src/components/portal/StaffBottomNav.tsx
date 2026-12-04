import { NavLink } from "react-router-dom";
import { BOTTOM_NAV_CLASS, bottomItemClass, bottomPillClass } from "./navStyles";
import type { StaffNavItem } from "./StaffHeader";

const COLS: Record<number, string> = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4", 5: "grid-cols-5" };

/** Menu bawah portal guru/admin di HP dan tablet (<1024px), bergaya sama dengan menu bawah siswa. */
export default function StaffBottomNav({ label, nav }: { label: string; nav: StaffNavItem[] }) {
  return (
    <nav aria-label={label} data-bottom-nav className={BOTTOM_NAV_CLASS}>
      <div className={`grid h-[68px] ${COLS[nav.length] ?? "grid-cols-5"}`}>
        {nav.map(({ to, end, icon: Icon, label: text }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => bottomItemClass(isActive)}>
            {({ isActive }) => (
              <>
                <span className={bottomPillClass(isActive)}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="max-w-full truncate px-0.5">{text}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
