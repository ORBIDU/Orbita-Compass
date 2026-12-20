import { SEKOLAH_MANFAAT } from "@/content/untukSekolah";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import MascotFigure from "@/components/mascot/MascotFigure";
import { CONTAINER } from "@/components/landing/primitives";
import Reveal from "@/components/landing/motion/Reveal";
import { Meteors, Starfield } from "@/components/landing/motion/Sky";
import kaca from "@/assets/latihan/kaca.webp";
import buku from "@/assets/latihan/buku.webp";
import topi from "@/assets/latihan/topi.webp";
import kalkulator from "@/assets/latihan/kalkulator.webp";

const GAMBAR: Record<(typeof SEKOLAH_MANFAAT.cards)[number]["icon"], string> = {
  personal: kaca,
  terintegrasi: buku,
  terarah: topi,
  terukur: kalkulator,
};

/** Garis warna di atas tiap kartu, bergantian biru dan oranye. */
const AKSEN = ["bg-gradient-orbit-x", "bg-gradient-sun-x"];

/**
 * "Apa yang Didapat Sekolah?": langit navy berbintang dengan meteor, maskot yang
 * menyapa di samping judul, dan empat kartu kaca dengan ikon 3D yang melayang di
 * atasnya. Kartu muncul berurutan saat di-scroll dan terangkat saat disentuh kursor.
 */
export default function ManfaatSection() {
  const ref = usePauseOffscreen<HTMLElement>();
  const M = SEKOLAH_MANFAAT;

  return (
    <section ref={ref} aria-labelledby="sekolah-manfaat" className="on-dark relative overflow-hidden bg-gradient-navy">
      {/* Tepi atas dan bawah melengkung dari/ke section putih. */}
      <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 top-[-1px] h-[40px] w-full rotate-180 lg:h-[70px]">
        <path d="M0,80 C360,10 1080,10 1440,80 Z" className="fill-white" />
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Starfield count={50} seed={57} />
        <Meteors
          meteors={[
            { left: 30, top: -4, duration: 12, delay: -4, length: 180 },
            { left: 88, top: 6, duration: 15, delay: -10, length: 200 },
          ]}
          angle={-50}
        />
        <span className="absolute left-1/2 top-[55%] h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orbit-2/20 blur-[120px]" />
      </div>

      <div className={`${CONTAINER} relative py-24 lg:py-36 xl:max-w-[1360px]`}>
        <Reveal className="relative mx-auto flex max-w-[760px] flex-col items-center text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-sun-2 lg:text-sm">{M.kicker}</span>
          <h2 id="sekolah-manfaat" className="mt-3 text-balance text-[30px] font-bold leading-tight text-white sm:text-[38px] lg:text-[46px]">
            {M.titleLead}
            <span className="bg-gradient-sun-x bg-clip-text text-transparent">{M.titleAccent}</span>
          </h2>
          <p className="mt-3 text-base text-night-sub lg:text-lg">{M.subtitle}</p>
          {/* Maskot menyapa di samping judul (laptop). */}
          <svg
            viewBox="130 120 380 250"
            aria-hidden="true"
            className="pointer-events-none absolute -right-36 top-0 hidden w-[150px] overflow-visible motion-safe:animate-ob-float xl:block"
          >
            <MascotFigure tilt={-8} mouth="lebar" />
          </svg>
        </Reveal>

        <div className="mt-20 grid w-full gap-x-5 gap-y-16 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-x-7">
          {M.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 120} className="group relative">
              <div className="relative h-full rounded-3xl border border-white/15 bg-kaca-navy px-6 pb-7 pt-16 backdrop-blur-sm transition duration-300 group-hover:-translate-y-2 group-hover:border-white/35 group-hover:shadow-[0_24px_60px_rgba(0,178,221,0.25)] lg:px-7 lg:pb-8">
                <span aria-hidden="true" className={`absolute inset-x-7 top-0 h-1 rounded-b-full ${AKSEN[i % 2]}`} />
                <img
                  src={GAMBAR[card.icon]}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="absolute -top-12 left-6 h-24 w-24 select-none object-contain drop-shadow-[0_16px_22px_rgba(4,12,40,0.5)] transition duration-300 motion-safe:animate-ob-float group-hover:scale-110 lg:left-7"
                  style={{ animationDelay: `${-i * 1.3}s`, rotate: `${i % 2 ? 10 : -10}deg` }}
                />
                <h3 className="text-xl font-bold text-white lg:text-2xl">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-night-sub lg:text-base">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-[40px] w-full lg:h-[70px]">
        <path d="M0,80 C360,10 1080,10 1440,80 Z" className="fill-white" />
      </svg>
    </section>
  );
}
