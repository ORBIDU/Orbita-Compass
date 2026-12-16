import { Link } from "react-router-dom";
import { ROUTES } from "@/config/navigation";
import { SNBP_CTA, SNBP_HERO as H } from "@/content/siapSnbpPublik";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import { Meteors, Starfield, type MeteorSpec } from "@/components/landing/motion/Sky";
import Cloud from "@/components/landing/motion/Cloud";
import { CONTAINER, PillLink } from "@/components/landing/primitives";
import { useLandingNav } from "@/components/landing/useLandingNav";
import { CategoryChip } from "@/components/snbp/ChoiceResultCard";
import bimasakti from "@/assets/publik/sekolah/sekolah-bimasakti.svg";
import roket from "@/assets/publik/sekolah/sekolah-roket.svg";
import api from "@/assets/publik/sekolah/sekolah-roket-api.svg";
import siswa from "@/assets/publik/sekolah/sekolah-siswa.svg";
import maskotMini from "@/assets/publik/sekolah/sekolah-maskot-mini.svg";
import tanah from "@/assets/publik/sekolah/sekolah-tanah.svg";

const METEORS: MeteorSpec[] = [
  { left: 24, top: 4, duration: 9, delay: -1, length: 200 },
  { left: 58, top: 0, duration: 11, delay: -6, length: 240 },
  { left: 90, top: 16, duration: 13, delay: -3.5, length: 180 },
];

const IMG = "pointer-events-none absolute h-auto max-w-none select-none";

/** Siswa di atas roket (aset Untuk Sekolah) dengan awan, maskot kecil, dan kartu contoh hasil. */
function HeroArt() {
  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-[560px] lg:max-w-none">
      <div aria-hidden="true">
        <Cloud className="opacity-70" style={{ left: "-8%", top: "62%", width: "52%" }} />
        <Cloud className="opacity-60 [animation-direction:alternate-reverse] [animation-duration:18s]" style={{ left: "58%", top: "4%", width: "46%" }} />
        {/* Siswa, roket, dan api berbagi viewBox yang sama, jadi ditumpuk di satu kotak. */}
        <div className="absolute left-[14%] top-[2%] aspect-[545/535] w-[78%] motion-safe:animate-ob-melayang">
          <img src={api} alt="" className="absolute inset-0 h-full w-full origin-[76%_76%] motion-safe:animate-ob-api" />
          <img src={roket} alt="" className="absolute inset-0 h-full w-full" />
          <img src={siswa} alt="" className="absolute inset-0 h-full w-full" />
        </div>
        <img src={maskotMini} alt="" className={`${IMG} motion-safe:animate-ob-float`} style={{ left: "84%", top: "50%", width: "13%" }} />
      </div>

      {/* Kartu contoh hasil: diberi label "Contoh hasil" supaya tidak dikira data sungguhan. */}
      <div className="absolute bottom-[2%] left-0 w-[92%] max-w-[340px] sm:w-[78%] rounded-2xl bg-white p-3.5 text-left shadow-[0_18px_40px_rgba(6,14,40,0.35)] sm:p-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-prose-dim">{H.sample.label}</p>
        <ul className="mt-2 flex flex-col gap-2">
          {H.sample.rows.map((r) => (
            <li key={r.choice} className="flex items-center justify-between gap-3 rounded-xl bg-surface-soft px-3 py-2">
              <span className="flex min-w-0 flex-col">
                <span className="text-[11px] font-semibold text-prose-dim">{r.choice}</span>
                <span className="truncate text-sm font-semibold text-space-1">{r.prodi}</span>
              </span>
              <CategoryChip category={r.category} className="px-2.5 py-1 text-xs" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Hero landing Siap SNBP publik: langit malam, siswa di atas roket, dan ajakan daftar. */
export default function SnbpHero() {
  const ref = usePauseOffscreen<HTMLElement>();
  const { loggedIn } = useLandingNav();

  return (
    <section ref={ref} className="on-dark relative overflow-hidden bg-sekolah-hero">
      <Starfield count={60} seed={23} maxTop={85} />
      <Meteors meteors={METEORS} />
      <img src={bimasakti} alt="" aria-hidden="true" className={`${IMG} right-0 top-[4%] w-[80%] opacity-80 motion-safe:animate-ob-kilau lg:w-[62%]`} />
      <span
        aria-hidden="true"
        className="absolute right-[8%] top-[9%] aspect-square w-9 rounded-full bg-bulan shadow-[0_0_40px_14px_rgba(255,231,163,0.35)] motion-safe:animate-ob-denyut lg:w-12"
      />

      <div className={`${CONTAINER} relative grid items-center gap-8 pb-16 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 lg:pb-24 lg:pt-20 xl:pb-28`}>
        <div className="flex flex-col items-start gap-5 lg:gap-6">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-night-light ring-1 ring-white/15">
            {H.badge}
          </span>
          <h1 className="text-balance text-[34px] font-bold leading-[1.15] tracking-[-0.8px] text-white sm:text-5xl lg:text-[clamp(44px,4vw,68px)]">
            {H.titleLead}
            <span className="whitespace-nowrap font-accent text-[1.3em] font-bold leading-none tracking-normal text-sun-1">{H.titleAccent}</span>
          </h1>
          <p className="max-w-[580px] text-base leading-[1.65] text-night-sub lg:text-lg">{H.subtitle}</p>
          <div className="mt-1 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            {loggedIn ? (
              <PillLink to={ROUTES.persiapanSnbp} variant="sun" className="h-[54px] whitespace-nowrap lg:px-8">
                {SNBP_CTA.loggedIn}
              </PillLink>
            ) : (
              <>
                <PillLink to={ROUTES.daftar} variant="sun" className="h-[54px] whitespace-nowrap lg:px-8">
                  {SNBP_CTA.guest}
                </PillLink>
                <Link to={ROUTES.masuk} className="flex h-12 items-center justify-center whitespace-nowrap px-3 text-[15px] font-semibold text-white transition hover:text-sun-2">
                  {SNBP_CTA.masuk}
                </Link>
              </>
            )}
          </div>
        </div>

        <HeroArt />
      </div>

      <img src={tanah} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-full select-none" />
    </section>
  );
}
