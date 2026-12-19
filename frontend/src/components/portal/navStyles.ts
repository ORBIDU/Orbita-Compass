/**
 * Gaya satu item menu desktop di header staf (docs/design/portal/PortalHeader.dc.html):
 * setinggi header, menu aktif ditandai garis bawah biru.
 */
export function navItemClasses(active: boolean): string {
  return [
    "flex h-full items-center gap-2 whitespace-nowrap border-b-2 px-2.5 pt-0.5 text-sm transition-colors nav:px-3",
    active ? "border-orbit-1 font-semibold text-orbit-1" : "border-transparent font-medium text-prose hover:text-space-2",
  ].join(" ");
}

/** Ikon menu desktop disembunyikan di 1024–1399px supaya semua menu muat satu baris. */
export const NAV_ICON_CLASS = "hidden shrink-0 nav:block";

/** Satu item menu bawah HP/tablet (docs/design/portal/Portal-Dashboard-HP.dc.html). */
export const bottomItemClass = (active: boolean) =>
  `flex min-w-0 flex-col items-center justify-center gap-1 text-[11px] ${
    active ? "font-semibold text-orbit-1" : "font-medium text-prose"
  }`;

/** Latar ikon item menu bawah; biru muda saat aktif. */
export const bottomPillClass = (active: boolean) =>
  `flex h-7 w-11 items-center justify-center rounded-full transition-colors ${active ? "bg-tint-blue-bg" : ""}`;

/** Kerangka menu bawah: menempel di bawah layar, hanya di bawah 1024px. */
export const BOTTOM_NAV_CLASS =
  "fixed inset-x-0 bottom-0 z-40 border-t border-rim-soft bg-white pb-[env(safe-area-inset-bottom)] shadow-nav-up lg:hidden";

/** Ruang bawah isi halaman supaya tidak tertutup menu bawah. */
export const BOTTOM_NAV_SPACE = "pb-[calc(68px+env(safe-area-inset-bottom))] lg:pb-0";
