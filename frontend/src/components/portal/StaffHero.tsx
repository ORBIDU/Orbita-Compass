import { useMemo } from "react";
import { makeStars } from "@/lib/stars";
import { formatLongDate, greetingFor } from "@/lib/datetime";
import { HeroChip, HeroOrbitMascot } from "@/components/portal/HeroParts";

interface StaffHeroProps {
  name: string;
  body: string;
  /** Chip kosong dilewati. */
  chips: (string | null | undefined)[];
}

/** Kotak sambutan navy portal guru (Guru BK, Wali Kelas), bergaya sama dengan hero Dashboard siswa. */
export default function StaffHero({ name, body, chips }: StaffHeroProps) {
  const stars = useMemo(() => makeStars(28, 9), []);
  const now = useMemo(() => new Date(), []);
  const shown = chips.filter((c): c is string => Boolean(c));

  return (
    <section className="on-dark relative overflow-hidden rounded-[22px] bg-portal-hero-sm px-5 py-[22px] lg:grid lg:min-h-[196px] lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center lg:gap-6 lg:rounded-card-lg lg:bg-portal-hero lg:px-10 lg:py-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, opacity: s.opacity * 0.7 }}
          />
        ))}
      </div>

      <div className="relative flex flex-col gap-2 lg:gap-2.5">
        <span className="text-[13px] text-night-text lg:text-sm">
          {formatLongDate(now)} · {greetingFor(now)}
        </span>
        <h1 className="text-2xl font-bold leading-tight text-night-light lg:text-[32px] lg:tracking-[-0.5px]">{name}</h1>
        <p className="max-w-[620px] text-sm leading-relaxed text-night-sub lg:text-base">{body}</p>
        {shown.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1.5 lg:gap-2">
            {shown.map((c) => (
              <HeroChip key={c}>{c}</HeroChip>
            ))}
          </div>
        )}
      </div>

      {/* Orbit + maskot (desktop). */}
      <HeroOrbitMascot />
    </section>
  );
}
