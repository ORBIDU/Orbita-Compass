import MascotFigure from "@/components/mascot/MascotFigure";

/** Chip kecil di hero navy portal (Dashboard siswa, Guru BK). */
export function HeroChip({ children }: { children: string }) {
  return (
    <span className="flex h-7 items-center rounded-full border border-night-chip/20 bg-white/10 px-2.5 text-xs text-night-chip lg:h-[30px] lg:px-3 lg:text-[13px]">
      {children}
    </span>
  );
}

/** Titik oranye di orbit hero desktop (koordinat desain); dua terakhir samar. */
const ORBIT_DOTS: [number, number, boolean][] = [
  [17, 90, true],
  [52, 54, true],
  [171, 46, true],
  [246, 70, false],
  [207, 104, false],
];

/** Orbit + maskot di kanan hero navy portal (desktop saja). */
export function HeroOrbitMascot() {
  return (
    <svg viewBox="0 0 260 150" aria-hidden="true" className="relative hidden h-[150px] w-[260px] overflow-visible lg:block">
      <g transform="rotate(-12 130 78)">
        <ellipse cx="130" cy="78" rx="120" ry="34" fill="none" strokeWidth="1.4" className="stroke-mascot-orbit-soft [stroke-opacity:0.45]" />
        {ORBIT_DOTS.map(([cx, cy, solid]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" className={`fill-sun-1 ${solid ? "" : "[fill-opacity:0.35]"}`} />
        ))}
      </g>
      <g transform="translate(130.5 72) scale(0.255) translate(-320 -270)">
        <MascotFigure ring="solid" lookX={2} animated={false} />
      </g>
    </svg>
  );
}
