import { BookOpen, Info, PenLine, TrendingUp, Trophy, type LucideIcon } from "lucide-react";
import { RASIONALISASI_PREVIEW as T, type RasionalisasiFactorIcon } from "@/content/landing";
import ChoiceResultCard from "@/components/snbp/ChoiceResultCard";
import Reveal from "../motion/Reveal";
import { CONTAINER, PillLink, SECTION_Y, SectionHead } from "../primitives";
import { useLandingNav } from "../useLandingNav";
import DoodleLatar from "@/components/landing/DoodleLatar";

const FACTOR_ICON: Record<RasionalisasiFactorIcon, LucideIcon> = {
  rapor: TrendingUp,
  mapel: BookOpen,
  prestasi: Trophy,
  tka: PenLine,
};

/**
 * Preview Rasionalisasi SNBP di beranda (SPEK bagian 13): penjelasan singkat,
 * hal yang diperhatikan, dan contoh hasil berlabel "Contoh tampilan". Kartu
 * hasilnya sama dengan halaman Siap SNBP (ChoiceResultCard).
 */
export default function RasionalisasiPreviewSection() {
  const { loggedIn, snbpTo, snbpState } = useLandingNav();

  return (
    <section id="rasionalisasi" className={`relative isolate scroll-mt-16 bg-compass-soft lg:scroll-mt-20 ${SECTION_Y}`}>
      <DoodleLatar />
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16`}>
        <div className="flex flex-col gap-7">
          <SectionHead kicker={T.kicker} title={T.title} subtitle={T.subtitle} center={false} />
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-space-1">{T.factorsLabel}</h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {T.factors.map((f) => {
                const Icon = FACTOR_ICON[f.icon];
                return (
                  <li key={f.title} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-card ring-1 ring-rim-soft">
                    <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-orbit text-white">
                      <Icon size={20} />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-[15px] font-semibold leading-snug text-space-1">{f.title}</span>
                      <span className="text-sm leading-[1.55] text-prose">{f.body}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <PillLink to={snbpTo} state={snbpState} variant="sun" className="h-12 w-full sm:w-auto sm:self-start lg:h-[52px]">
            {loggedIn ? T.ctaLoggedIn : T.ctaGuest}
          </PillLink>
        </div>

        <div className="flex flex-col gap-4">
          <p className="flex items-center gap-2 self-center rounded-full bg-white/80 px-4 py-2 text-[13px] font-semibold text-prose ring-1 ring-rim-soft">
            <Info size={16} aria-hidden="true" className="shrink-0 text-orbit-1" />
            {T.sampleNote}
          </p>
          {T.choices.map((c, i) => (
            <Reveal key={c.majorId} delay={i * 120} className="grid">
              <ChoiceResultCard choice={c} index={i} heading="h3" />
            </Reveal>
          ))}
          <p className="text-center text-sm leading-[1.6] text-prose">{T.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
