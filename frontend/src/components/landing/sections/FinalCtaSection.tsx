import { FINAL_CTA } from "@/content/landing";
import { ROUTES } from "@/config/navigation";
import MascotFigure from "@/components/mascot/MascotFigure";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import { Meteors, Starfield, StarShape, type MeteorSpec } from "../motion/Sky";
import Reveal from "../motion/Reveal";
import { CONTAINER, PillLink } from "../primitives";
import { useLandingNav } from "../useLandingNav";

const METEORS: MeteorSpec[] = [
  { left: 30, top: 2, duration: 10, delay: -2, length: 200 },
  { left: 72, top: 0, duration: 13, delay: -7, length: 240 },
  { left: 98, top: 22, duration: 15, delay: -4, length: 180 },
];

/**
 * Ajakan penutup di latar navy (footer ada di PublicLayout). Supaya terasa hidup:
 * bintang berkelip, meteor, dua planet yang mengitari orbit, cahaya yang
 * berdenyut di belakang judul, dan maskot yang melayang. Semua gerakan mati
 * kalau pengguna meminta animasi dikurangi, dan berhenti saat section tidak terlihat.
 */
export default function FinalCtaSection() {
  const { loggedIn, portalTo } = useLandingNav();
  const ref = usePauseOffscreen<HTMLElement>();

  return (
    <section ref={ref} className="on-dark relative overflow-hidden bg-gradient-navy py-24 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Starfield count={48} seed={21} />
        <Meteors meteors={METEORS} />

        {/* Cahaya lembut di belakang judul */}
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orbit-2/20 blur-[90px] motion-safe:animate-ob-denyut lg:h-[620px] lg:w-[620px]" />

        {/* Dua orbit dengan planet yang berputar berlawanan arah */}
        <div className="absolute left-1/2 top-1/2 h-[118vw] w-[118vw] -translate-x-1/2 -translate-y-1/2 sm:h-[640px] sm:w-[640px] lg:h-[760px] lg:w-[760px]">
          <div className="h-full w-full rounded-full border border-dashed border-night-text/25 motion-safe:animate-ob-orbit">
            <span className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-sun shadow-[0_0_24px_6px_rgba(255,160,0,0.45)] lg:h-7 lg:w-7" />
          </div>
        </div>
        <div className="absolute left-1/2 top-1/2 hidden h-[1040px] w-[1040px] -translate-x-1/2 -translate-y-1/2 lg:block">
          <div className="h-full w-full rounded-full border border-night-text/15 motion-safe:animate-ob-orbit-balik">
            <span className="absolute bottom-[14.6%] left-[14.6%] h-4 w-4 -translate-x-1/2 translate-y-1/2 rounded-full bg-gradient-orbit shadow-[0_0_20px_5px_rgba(0,178,221,0.45)]" />
          </div>
        </div>

        <StarShape className="absolute left-[12%] top-[22%] h-5 w-5 text-sun-2 motion-safe:animate-ob-twinkle" />
        <StarShape className="absolute right-[14%] top-[64%] h-4 w-4 text-sun-2 [animation-delay:-2s] motion-safe:animate-ob-twinkle" />
        <StarShape className="absolute bottom-[14%] left-[22%] hidden h-3 w-3 text-night-light [animation-delay:-1s] motion-safe:animate-ob-twinkle sm:block" />
      </div>

      <div className={`${CONTAINER} relative flex flex-col items-center gap-4 text-center lg:gap-5`}>
        <svg viewBox="130 120 380 250" aria-hidden="true" className="h-14 w-20 overflow-visible motion-safe:animate-ob-float lg:h-20 lg:w-[120px]">
          <MascotFigure ring="solid" animated={false} />
        </svg>
        <Reveal className="flex flex-col items-center gap-4 lg:gap-5">
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-night-sub lg:text-sm">{FINAL_CTA.kicker}</p>
          <h2 className="text-balance text-[32px] font-medium leading-[1.15] tracking-[-1px] lg:text-[64px]">
            <span className="block text-night-light">{FINAL_CTA.titleTop}</span>
            <span className="block bg-gradient-sun-x bg-clip-text text-transparent">{FINAL_CTA.titleBottom}</span>
          </h2>
          <p className="max-w-[640px] text-base leading-[1.6] text-night-sub lg:text-lg">{FINAL_CTA.subtitle}</p>
        </Reveal>
        <PillLink to={loggedIn ? portalTo : ROUTES.daftar} variant="sun" className="mt-4 h-[54px] lg:px-7">
          {loggedIn ? FINAL_CTA.ctaLoggedIn : FINAL_CTA.cta}
        </PillLink>
      </div>
    </section>
  );
}
