import { LATIHAN_CTA as T, LATIHAN_HERO } from "@/content/latihanSoal";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import { Meteors, Starfield, StarShape } from "@/components/landing/motion/Sky";
import Reveal from "@/components/landing/motion/Reveal";
import { CONTAINER, PillLink } from "@/components/landing/primitives";
import MascotFigure from "@/components/mascot/MascotFigure";
import { SimbolLatar } from "./Hiasan";

/** Ajakan penutup Latihan Soal di langit malam (tanpa pohon). */
export default function LatihanCta({ loggedIn, to, state }: { loggedIn: boolean; to: string; state?: { from: string } }) {
  const ref = usePauseOffscreen<HTMLElement>();
  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-navy py-20 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Starfield count={44} seed={52} />
        <Meteors meteors={[{ left: 40, top: 0, duration: 11, delay: -4, length: 200 }, { left: 92, top: 18, duration: 14, delay: -9, length: 170 }]} />
        <SimbolLatar className="text-night-light/[0.08]" posisi={[[8, 20], [20, 70], [78, 18], [88, 66], [50, 88]]} />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orbit-2/20 blur-[90px] motion-safe:animate-ob-denyut" />
        <StarShape className="absolute left-[14%] top-[26%] h-5 w-5 text-sun-2 motion-safe:animate-ob-twinkle" />
        <StarShape className="absolute right-[16%] top-[60%] h-4 w-4 text-sun-2 [animation-delay:-2s] motion-safe:animate-ob-twinkle" />
      </div>
      <div className={`${CONTAINER} relative flex flex-col items-center text-center`}>
        <svg viewBox="130 120 380 250" aria-hidden="true" className="h-16 w-24 overflow-visible motion-safe:animate-ob-float lg:h-20 lg:w-[120px]">
          <MascotFigure ring="solid" animated={false} />
        </svg>
        <Reveal className="mt-4 flex flex-col items-center">
          <h2 className="text-balance text-[32px] font-bold leading-tight text-night-light lg:text-[52px]">{T.title}</h2>
          <p className="mt-3 max-w-[560px] text-base leading-relaxed text-night-sub lg:text-lg">{T.subtitle}</p>
        </Reveal>
        <PillLink to={to} state={state} variant="sun" className="mt-8 h-[54px] lg:px-8">
          {loggedIn ? LATIHAN_HERO.ctaLoggedIn : LATIHAN_HERO.ctaGuest}
        </PillLink>
      </div>
    </section>
  );
}
