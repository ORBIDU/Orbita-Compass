import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { TENTANG_HERO as H } from "@/content/tentangKami";
import { ROUTES } from "@/config/navigation";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Starfield } from "@/components/landing/motion/Sky";
import siswaOrbit from "@/assets/publik/tentang/siswa-orbit.webp";
import KilauOrbit from "@/components/tentang/KilauOrbit";

/** Aurora: tiga cahaya besar yang bergeser pelan di tepi-tepi hero. */
const AURORA: { className: string; style: CSSProperties }[] = [
  { className: "-left-[15%] -top-[25%] h-[75%] w-[60%] bg-[#00B2DD]/30", style: { animationDelay: "0s" } },
  { className: "-right-[20%] top-[5%] h-[70%] w-[55%] bg-[#7C5CFF]/35", style: { animationDelay: "-6s" } },
  { className: "-bottom-[30%] left-[20%] h-[60%] w-[55%] bg-[#FF7000]/20", style: { animationDelay: "-11s" } },
];

/** Titik-titik halus seperti kertas titik, memudar di tepi. */
const TITIK: CSSProperties = {
  backgroundImage: "radial-gradient(rgba(255,255,255,0.13) 1px, transparent 1.4px)",
  backgroundSize: "28px 28px",
  maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 85%)",
  WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 85%)",
};

/** Kata yang muncul naik satu per satu. */
function Kata({ children, urutan }: { children: string; urutan: number }) {
  return (
    <span className="inline-block motion-safe:animate-ob-muncul" style={{ animationDelay: `${150 + urutan * 90}ms` }}>
      {children}
    </span>
  );
}

/**
 * Kata "orbit" dengan cincin yang tergores sendiri dan planet kecil yang
 * mengitarinya (planet tidak tampil kalau animasi dikurangi).
 */
function KataOrbit({ urutan }: { urutan: number }) {
  const diam = useReducedMotion();
  const jalur = "M 10 60 A 150 42 0 1 1 310 60 A 150 42 0 1 1 10 60";
  return (
    <span className="relative inline-block px-[0.12em] motion-safe:animate-ob-muncul" style={{ animationDelay: `${150 + urutan * 90}ms` }}>
      <span className="relative z-[1] bg-gradient-sun-x bg-clip-text pr-[0.06em] font-accent text-[1.25em] font-normal leading-none text-transparent">{H.titleAccent}</span>
      <svg aria-hidden="true" viewBox="0 0 320 120" className="pointer-events-none absolute left-1/2 top-1/2 w-[128%] -translate-x-1/2 -translate-y-[46%] -rotate-[10deg] overflow-visible">
        <path d={jalur} pathLength={1} fill="none" stroke="#F1AD00" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1" className="motion-safe:animate-ob-gores" />
        {!diam && (
          <circle r="9" className="fill-orbit-2" style={{ filter: "drop-shadow(0 0 8px #00B2DD)" }}>
            <animateMotion dur="5s" repeatCount="indefinite" path={jalur} begin="1.6s" />
          </circle>
        )}
      </svg>
    </span>
  );
}

/**
 * Hero Tentang Kami: kalimat manifesto besar yang muncul kata per kata, kata "orbit"
 * dilingkari cincin dengan planet yang mengitarinya, aurora bergeser di latar,
 * lalu tombol. Laptop: setinggi layar.
 */
export default function TentangHero() {
  const ref = usePauseOffscreen<HTMLElement>();
  const kataAtas = H.titleTop.split(" ");
  const kataBawah = H.titleAfter.split(" ");

  return (
    <section
      ref={ref}
      aria-labelledby="tentang-judul"
      className="on-dark relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-[#070B1F] lg:min-h-[calc(100svh-5rem)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {AURORA.map((a, i) => (
          <span key={i} className={`absolute rounded-[50%] blur-[100px] motion-safe:animate-ob-aurora ${a.className}`} style={a.style} />
        ))}
        <div className="absolute inset-0" style={TITIK} />
        <Starfield count={50} seed={61} />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-10 px-5 pb-14 pt-14 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:py-10">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur motion-safe:animate-ob-muncul">
            <Sparkles size={16} aria-hidden="true" className="text-sun-2" />
            {H.kicker}
          </span>

          <h1
            id="tentang-judul"
            className="mt-8 text-balance text-[36px] font-bold leading-[1.05] tracking-[-1px] text-white min-[380px]:text-[44px] min-[380px]:tracking-[-1.5px] sm:text-[64px] lg:text-[68px] lg:tracking-[-2px] xl:text-[80px]"
          >
            {kataAtas.map((k, i) => (
              <span key={i}>
                <Kata urutan={i}>{k}</Kata>{" "}
              </span>
            ))}
            {/* "orbit" + "nya" menempel; kata sesudahnya boleh turun baris di HP. */}
            <span className="whitespace-nowrap">
              <KataOrbit urutan={kataAtas.length} />
              <Kata urutan={kataAtas.length + 1}>{kataBawah[0]}</Kata>
            </span>
            {kataBawah.slice(1).map((k, i) => (
              <span key={i}>
                {" "}
                <Kata urutan={kataAtas.length + 2 + i}>{k}</Kata>
              </span>
            ))}
          </h1>

          <p
            className="mt-8 max-w-[620px] text-base leading-relaxed text-night-sub motion-safe:animate-ob-muncul sm:text-lg lg:text-xl"
            style={{ animationDelay: "700ms" }}
          >
            {H.body}
          </p>

          <div className="mt-9 flex w-full flex-col items-center gap-3 motion-safe:animate-ob-muncul sm:w-auto sm:flex-row lg:justify-start" style={{ animationDelay: "850ms" }}>
            <a
              href="#tim"
              className="inline-flex h-[54px] w-full max-w-[360px] items-center justify-center rounded-full bg-gradient-sun-x px-8 text-base font-semibold text-space-2 shadow-sun transition hover:brightness-105 sm:w-auto"
            >
              {H.primary}
            </a>
            <Link
              to={ROUTES.kontak}
              className="inline-flex h-[54px] w-full max-w-[360px] items-center justify-center rounded-full px-7 text-base font-semibold text-white ring-[1.5px] ring-white/35 transition hover:bg-white/10 sm:w-auto"
            >
              {H.secondary}
            </Link>
          </div>
        </div>

        {/* Ilustrasi 3 siswa melayang di antara planet (Gemini, latar hijau dibuang), dikelilingi kilau. */}
        <div className="relative mx-auto w-full max-w-[460px] motion-safe:animate-ob-muncul sm:max-w-[560px] lg:max-w-none" style={{ animationDelay: "500ms" }}>
          <div className="motion-safe:animate-ob-float">
            <KilauOrbit>
              <img
                src={siswaOrbit}
                alt={H.ilustrasiAlt}
                width={1200}
                height={808}
                fetchPriority="high"
                className="w-full drop-shadow-[0_30px_60px_rgba(0,178,221,0.25)]"
              />
            </KilauOrbit>
          </div>
        </div>
      </div>
    </section>
  );
}
