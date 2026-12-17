import { HERO } from "@/content/landing";
import { ROUTES } from "@/config/navigation";
import MascotSlot from "@/components/mascot/MascotSlot";
import angkasa from "@/assets/publik/hero-angkasa.svg";
import sekolah from "@/assets/publik/hero-sekolah.webp";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import Cloud from "../motion/Cloud";
import { Meteors, Starfield, StarShape, type MeteorSpec } from "../motion/Sky";
import { CONTAINER, PillButton, PillLink } from "../primitives";
import { useLandingNav } from "../useLandingNav";

const METEORS: MeteorSpec[] = [
  { left: 92, top: 4, duration: 9, delay: -3, length: 140 },
  { left: 70, top: 0, duration: 12, delay: -8, length: 110 },
];

/**
 * Hero beranda (docs/design/publik/Beranda-Desktop.jpg).
 *
 * Laptop (lg ke atas): teks di kiri, panel angkasa di kanan. Panel angkasa (blob
 * navy, planet, dua meteor) adalah satu SVG dari desain, tinggi hero mengikuti
 * rasio panel (1142:1018 dari 66% lebar; 60% di lebar 1024–1279 supaya teks tidak
 * menabrak blob). Gedung sekolah di kiri bawah.
 *
 * HP dan tablet: seluruh hero menjadi angkasa navy (maskot, bintang, meteor,
 * teks, tombol), ditutup awan, lalu dilanjutkan gedung sekolah di latar putih.
 * Maskot memakai MascotSlot di kedua versi.
 */
export default function HeroSection() {
  const { loggedIn, portalTo, scrollTo } = useLandingNav();
  const ref = usePauseOffscreen<HTMLElement>();

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-navy lg:min-h-[53.5vw] lg:bg-white lg:bg-none xl:min-h-[min(58.8vw,1018px)]">
      {/* HP/tablet: langit berbintang di belakang seluruh hero. */}
      <div aria-hidden="true" className="lg:hidden">
        <Starfield count={36} seed={11} maxTop={70} />
        <Meteors meteors={METEORS} />
        <StarShape className="absolute left-[9%] top-[14%] h-4 w-4 text-sun-2 motion-safe:animate-ob-twinkle" />
        <StarShape className="absolute right-[12%] top-[34%] h-3 w-3 text-sun-2 [animation-delay:-2s] motion-safe:animate-ob-twinkle" />
        <span className="absolute right-[8%] top-[6%] h-10 w-10 rounded-full bg-gradient-sun opacity-90 shadow-[0_0_30px_8px_rgba(255,160,0,0.35)] sm:h-14 sm:w-14" />
        <span className="absolute left-[12%] top-[40%] h-3 w-3 rounded-full bg-orbit-2 opacity-80 motion-safe:animate-ob-float" />
      </div>

      {/* Laptop: panel angkasa. Kotak dalam selalu berasio desain (posisi maskot dalam persen tetap pas) dan
          menempel di kiri: kalau hero lebih tinggi, yang terpotong sisi kanan, tepi blob tidak mendekati teks. */}
      <div className="absolute inset-y-0 right-0 hidden overflow-hidden lg:block lg:w-[60%] xl:w-[66%]">
        <div className="absolute left-0 top-0 aspect-[1142/1018] h-full">
          <img src={angkasa} alt="" className="absolute inset-0 h-full w-full" />
          {/* Kotak MascotSlot dihitung dari posisi maskot di desain (relatif ke panel). */}
          <div className="absolute left-[48.2%] top-[27.6%] h-[26.3%] w-[35.6%]">
            <MascotSlot className="h-full w-full" />
          </div>
        </div>
      </div>

      {/* HP/tablet: maskot di tengah atas dengan cahaya lembut. */}
      <div className="relative mx-auto mt-12 aspect-[3/2] w-[min(62%,300px)] sm:mt-16 lg:hidden">
        <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-orbit-1/35 blur-3xl" />
        <MascotSlot className="relative h-full w-full" />
      </div>

      <div className={`${CONTAINER} relative flex flex-col lg:min-h-[53.5vw] xl:min-h-[min(58.8vw,1018px)]`}>
        <div className="flex flex-col gap-4 pt-10 sm:mx-auto sm:max-w-[600px] lg:mx-0 lg:max-w-[min(52vw,780px)] lg:gap-6 lg:pt-[8vw] xl:pt-[min(16.5vw,290px)]">
          <h1 className="text-[34px] font-bold leading-[1.15] tracking-[-0.8px] sm:text-5xl lg:text-[3.3vw] xl:text-[min(3.7vw,68px)]">
            <span className="block text-white lg:whitespace-nowrap lg:bg-gradient-orbit-x lg:bg-clip-text lg:text-transparent">{HERO.titleTop}</span>
            <span className="block bg-gradient-sun-x bg-clip-text text-transparent lg:whitespace-nowrap">{HERO.titleBottom}</span>
          </h1>
          <p className="max-w-[600px] text-base leading-[1.6] text-night-sub lg:max-w-[42vw] lg:text-lg lg:text-space-2 xl:max-w-[600px] xl:text-xl">{HERO.subtitle}</p>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-2">
            {loggedIn ? (
              <PillLink to={portalTo} variant="sun" className="h-12 lg:h-[52px]">
                {HERO.primaryCtaLoggedIn}
              </PillLink>
            ) : (
              <PillLink to={ROUTES.daftar} variant="sun" className="h-12 lg:h-[52px]">
                {HERO.primaryCta}
              </PillLink>
            )}
            <PillButton
              variant="outline"
              icon="none"
              onClick={() => scrollTo("masalah")}
              className="h-12 max-lg:border-white/30 max-lg:bg-white/10 max-lg:text-white max-lg:hover:bg-white/15 lg:h-[52px]"
            >
              {HERO.secondaryCta}
            </PillButton>
          </div>
        </div>

        <img
          src={sekolah}
          alt={HERO.schoolAlt}
          width={850}
          height={734}
          className="hidden lg:ml-[12%] lg:mt-auto lg:block lg:w-[16vw] lg:self-start lg:pt-8 xl:w-[min(22vw,420px)]"
        />
      </div>

      {/* HP/tablet: awan menutup langit, lalu gedung sekolah dengan logo kampus di latar putih. */}
      <div className="relative mt-24 bg-white sm:mt-32 lg:hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-full h-[90px] sm:h-[140px]">
          <Cloud className="-left-12 bottom-[-10px] w-[58%] sm:w-[46%]" />
          <Cloud className="left-[28%] bottom-[-6px] w-[52%] [animation-delay:-5s] sm:w-[40%]" />
          <Cloud className="-right-14 bottom-[-12px] w-[60%] [animation-delay:-9s] sm:w-[46%]" />
          <div className="absolute inset-x-0 bottom-0 h-5 bg-white" />
        </div>
        <img src={sekolah} alt={HERO.schoolAlt} width={850} height={734} className="relative mx-auto w-[min(78%,380px)] pt-2" />
      </div>
    </section>
  );
}
