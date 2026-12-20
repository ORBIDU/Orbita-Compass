import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { School } from "lucide-react";
import { SEKOLAH_HERO as H } from "@/content/untukSekolah";
import { whatsappLink } from "@/config/brand";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Meteors, Starfield, StarShape } from "@/components/landing/motion/Sky";
import { PillExternal } from "@/components/landing/primitives";
import MascotFigure, { type MascotEyes, type MascotMouth } from "@/components/mascot/MascotFigure";
import roketLambai from "@/assets/publik/sekolah/roket-lambai.webp";
import roketMelesat from "@/assets/publik/sekolah/roket-melesat.webp";

/**
 * Babak animasi astronot pelajar di hero:
 * kosong → datang (meluncur dari kanan layar) → ajak dan tanya (melayang sambil melambai,
 * gelombang omongan bergantian) → pergi (melesat ke sudut kiri atas hero sambil pamit)
 * → senyum (maskot masih tersenyum) → ulang.
 */
type Babak = "kosong" | "datang" | "ajak" | "tanya" | "pergi" | "senyum";

const LAMA: Record<Babak, number> = {
  kosong: 1400,
  datang: 1700,
  ajak: 2400,
  tanya: 3000,
  pergi: 1600,
  senyum: 1600,
};
const BERIKUT: Record<Babak, Babak> = {
  kosong: "datang",
  datang: "ajak",
  ajak: "tanya",
  tanya: "pergi",
  pergi: "senyum",
  senyum: "kosong",
};

/** Omongan yang tampil di tiap babak (babak lain tanpa gelembung). */
const UCAPAN: Partial<Record<Babak, string>> = {
  ajak: H.ucapan.ajak,
  tanya: H.ucapan.tanya,
  pergi: H.ucapan.pergi,
};

/** Wajah maskot di tiap babak: melongo ":0" saat roket datang, "^-^" saat roket pergi. */
const WAJAH: Record<Babak, { eyes: MascotEyes; mouth: MascotMouth; lookX: number; lookY: number }> = {
  kosong: { eyes: "normal", mouth: "senyum", lookX: 0, lookY: 0 },
  datang: { eyes: "normal", mouth: "o", lookX: 12, lookY: -4 },
  ajak: { eyes: "normal", mouth: "o", lookX: 10, lookY: -9 },
  tanya: { eyes: "normal", mouth: "o", lookX: 10, lookY: -9 },
  pergi: { eyes: "senang", mouth: "lebar", lookX: -10, lookY: -10 },
  senyum: { eyes: "senang", mouth: "lebar", lookX: 0, lookY: 0 },
};

function useBabak(diam: boolean) {
  const [babak, setBabak] = useState<Babak>(diam ? "ajak" : "kosong");
  useEffect(() => {
    if (diam) return;
    const id = window.setTimeout(() => setBabak((b) => BERIKUT[b]), LAMA[babak]);
    return () => window.clearTimeout(id);
  }, [babak, diam]);
  return diam ? "ajak" : babak;
}

/** Planet bercincin di pojok kanan bawah (kanan atas dipakai roket melambai). */
function PlanetCincin({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="planet-sekolah" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFB86B" />
          <stop offset="0.55" stopColor="#FF7000" />
          <stop offset="1" stopColor="#7A1F5C" />
        </radialGradient>
      </defs>
      <g transform="rotate(-18 120 120)">
        <ellipse cx="120" cy="120" rx="116" ry="26" fill="none" stroke="#F1AD00" strokeOpacity="0.5" strokeWidth="7" />
      </g>
      <circle cx="120" cy="120" r="72" fill="url(#planet-sekolah)" />
      <ellipse cx="96" cy="92" rx="26" ry="12" transform="rotate(-30 96 92)" fill="#fff" fillOpacity="0.25" />
      {/* Cincin bagian depan menutupi bawah planet. */}
      <g transform="rotate(-18 120 120)">
        <clipPath id="cincin-depan">
          <rect x="0" y="120" width="240" height="60" />
        </clipPath>
        <ellipse cx="120" cy="120" rx="116" ry="26" fill="none" stroke="#F1AD00" strokeWidth="7" clipPath="url(#cincin-depan)" />
      </g>
    </svg>
  );
}

/** Bulan kecil berkawah. */
function Bulan({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <circle cx="50" cy="50" r="46" fill="#C9D3EA" />
      <circle cx="50" cy="50" r="46" fill="url(#bayang-bulan)" />
      <defs>
        <radialGradient id="bayang-bulan" cx="0.3" cy="0.3" r="0.9">
          <stop offset="0.5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#1B2350" stopOpacity="0.7" />
        </radialGradient>
      </defs>
      <circle cx="34" cy="36" r="9" fill="#A9B4D0" />
      <circle cx="62" cy="60" r="12" fill="#A9B4D0" />
      <circle cx="60" cy="28" r="5" fill="#A9B4D0" />
    </svg>
  );
}

/** Awan nebula samar di tepi-tepi hero (bukan lingkaran cahaya di tengah). */
const NEBULA: { className: string; style: CSSProperties }[] = [
  {
    className: "left-[-12%] top-[-20%] h-[70%] w-[55%] bg-[#6D28D9]/35",
    style: { animationDelay: "0s" },
  },
  {
    className: "right-[-16%] top-[20%] h-[60%] w-[50%] bg-[#0965FA]/30",
    style: { animationDelay: "-4s" },
  },
  {
    className: "bottom-[-25%] left-[25%] h-[55%] w-[50%] bg-[#DB2777]/20",
    style: { animationDelay: "-8s" },
  },
];

/**
 * Panggung kanan: maskot ORBIDU melayang dan memperhatikan astronot pelajar yang
 * datang naik roket dari kanan layar, melambai, lalu melesat ke sudut kiri atas hero.
 */
function Panggung({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const diam = useReducedMotion();
  const babak = useBabak(diam);
  const jangkarRef = useRef<HTMLDivElement>(null);
  const [tujuan, setTujuan] = useState({ x: -900, y: -700 });
  const wajah = WAJAH[babak];

  // Sebelum melesat: hitung jarak dari tempat melambai ke luar sudut kiri atas hero.
  useEffect(() => {
    if (babak !== "tanya") return;
    const j = jangkarRef.current?.getBoundingClientRect();
    const s = sectionRef.current?.getBoundingClientRect();
    if (!j || !s) return;
    setTujuan({ x: -(j.right - s.left) - 40, y: -(j.bottom - s.top) - 40 });
  }, [babak, sectionRef]);

  const gerak: Record<Babak, CSSProperties> = {
    kosong: {
      transform: "translate(110vw, 40px)",
      transition: "none",
      opacity: 0,
    },
    datang: {
      transform: "translate(0, 0)",
      transition: "transform 1.7s cubic-bezier(.15,.75,.3,1)",
    },
    ajak: { transform: "translate(0, 0)" },
    tanya: { transform: "translate(0, 0)" },
    pergi: {
      transform: `translate(${tujuan.x}px, ${tujuan.y}px)`,
      transition: "transform 1.5s cubic-bezier(.55,0,.85,.4)",
    },
    senyum: {
      transform: `translate(${tujuan.x}px, ${tujuan.y}px)`,
      transition: "none",
      opacity: 0,
    },
  };
  const melesat = babak === "pergi" || babak === "senyum";
  const ucapan = UCAPAN[babak];

  return (
    <div aria-hidden="true" className="relative z-0 mx-auto h-[190px] w-full sm:h-[240px] lg:h-[440px] lg:max-w-[520px]">
      {/* Tempat astronot melambai: kanan atas panggung. */}
      {/* Tempat astronot melambai. HP/tablet: gelembung + astronot di tengah (geser setengah lebar gelembung).
          Laptop: kanan atas panggung. */}
      <div
        ref={jangkarRef}
        className="absolute left-[calc(50%-38px)] top-0 w-[180px] sm:w-[240px] lg:left-auto lg:right-0 lg:w-[300px]"
      >
        <div className="relative" style={gerak[babak]}>
          <img src={roketLambai} alt="" draggable={false} className={`block w-full select-none ${melesat ? "opacity-0" : ""}`} />
          {ucapan && (
            // key berganti setiap omongan berganti, supaya gelembung muncul ulang.
            <span
              key={babak}
              className="absolute right-[85%] top-[4%] w-max max-w-[130px] origin-right rounded-2xl rounded-tr-sm bg-white px-3 py-2 text-[12px] font-bold leading-snug text-space-2 shadow-[0_14px_30px_rgba(4,12,40,0.45)] motion-safe:animate-ob-pop sm:max-w-[200px] sm:px-4 sm:py-2.5 sm:text-[14px] lg:max-w-[230px] lg:text-[15px]"
            >
              {ucapan}
              {/* Ekor gelembung di sisi kanan, mengarah ke astronot. */}
              <span className="absolute -right-1.5 top-3 h-3 w-3 rotate-45 bg-white" />
            </span>
          )}
          {/* Pose melesat lebih lebar (api panjang); hidung roket tetap di titik yang sama. */}
          <img src={roketMelesat} alt="" draggable={false} className={`absolute left-0 top-0 w-[131%] max-w-none select-none ${melesat ? "" : "opacity-0"}`} />
        </div>
      </div>

      {/* Maskot di kiri bawah panggung, matanya mengikuti roket (hanya laptop). */}
      <svg viewBox="130 120 380 250" className="absolute bottom-[2%] left-0 hidden w-[290px] overflow-visible lg:block">
        <MascotFigure ring="solid" eyes={wajah.eyes} mouth={wajah.mouth} lookX={wajah.lookX} lookY={wajah.lookY} tilt={babak === "pergi" ? -6 : 4} />
      </svg>
    </div>
  );
}

/** Pita oranye berjalan di bawah hero, berisi hal-hal yang dibantu ORBIDU di sekolah. */
function Pita() {
  const isi = [...H.pita, ...H.pita];
  return (
    <div
      aria-hidden="true"
      className="relative z-10 -mx-8 -mb-5 -rotate-1 overflow-hidden bg-gradient-sun-x py-3.5 lg:py-4"
    >
      <div className="flex w-max motion-safe:animate-ob-marquee">
        {isi.map((t, i) => (
          <span key={i} className="flex items-center gap-5 pr-5 text-[15px] font-bold text-space-2 lg:gap-7 lg:pr-7 lg:text-lg">
            {t}
            <StarShape className="h-4 w-4 text-white" />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Hero Kemitraan Sekolah bertema luar angkasa: nebula di tepi, planet bercincin, bulan,
 * bintang rapat; judul dengan garis bawah yang tergores sendiri di kiri; di kanan
 * astronot pelajar naik roket dan maskot yang bereaksi; pita berjalan di bawahnya.
 */
export default function SekolahHero() {
  const ref = usePauseOffscreen<HTMLElement>();

  return (
    <section ref={ref} aria-labelledby="sekolah-judul" className="on-dark relative overflow-hidden bg-white">
      {/* Latar gelap berhenti tepat di atas strip putih bawah, supaya tidak ada garis tipis di sambungannya. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-14 top-0 bg-[#060818] lg:bottom-16" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {NEBULA.map((n, i) => (
          <span key={i} className={`absolute rounded-[50%] blur-[90px] motion-safe:animate-ob-denyut ${n.className}`} style={n.style} />
        ))}
        <Starfield count={120} seed={47} />
        <Meteors
          meteors={[
            { left: 30, top: -6, duration: 12, delay: -3, length: 180 },
            { left: 78, top: -8, duration: 15, delay: -9, length: 220 },
          ]}
          angle={-50}
        />
        <PlanetCincin className="absolute -right-6 bottom-[14%] hidden w-[200px] opacity-90 motion-safe:animate-ob-float lg:block" />
        <Bulan className="absolute bottom-[14%] left-[3%] hidden w-16 motion-safe:animate-ob-float lg:block" />
      </div>

      {/* Isi + pita setinggi layar (dikurangi header 64px / 80px), jadi tidak ada putih yang terlihat. */}
      <div className="flex min-h-[calc(100svh-4rem)] flex-col lg:min-h-[calc(100svh-5rem)]">
        <div className="relative mx-auto grid w-full max-w-[1240px] flex-1 items-center gap-6 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-10 lg:pb-20 lg:pt-16">
          <div className="relative z-[1] flex flex-col items-center text-center lg:z-auto lg:items-start lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur motion-safe:animate-ob-muncul">
              <School size={16} aria-hidden="true" className="text-sun-2" />
              {H.kicker}
            </span>
            <h1
              id="sekolah-judul"
              className="mt-5 text-balance text-[34px] font-bold leading-[1.15] tracking-[-1px] text-white motion-safe:animate-ob-muncul sm:text-[46px] lg:text-[56px]"
            >
              {H.titleTop} {H.titleLead}
              <span className="relative inline-block whitespace-nowrap">
                <span className="bg-gradient-sun-x bg-clip-text text-transparent">{H.titleAccent}</span>
                {/* Garis bawah coretan tangan yang tergores saat halaman dibuka. */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full overflow-visible lg:h-4"
                >
                  <path
                    d="M4 14 C 70 4, 160 4, 296 10"
                    pathLength={1}
                    fill="none"
                    stroke="#F1AD00"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="1"
                    className="motion-safe:animate-ob-gores"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-[560px] text-[15px] leading-relaxed text-night-sub motion-safe:animate-ob-muncul sm:text-base lg:text-lg">
              {H.body.before}
              <strong className="font-semibold text-white">{H.body.brand}</strong>
              {H.body.after}
            </p>
            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <PillExternal href={whatsappLink("sekolah")} variant="sun" className="h-[54px] w-full max-w-[360px] sm:w-auto lg:px-8">
                {H.cta}
              </PillExternal>
              <a
                href="#cara-kerja"
                className="inline-flex h-[54px] w-full max-w-[360px] items-center justify-center rounded-full px-6 text-base font-semibold text-white ring-[1.5px] ring-white/35 transition hover:bg-white/10 sm:w-auto"
              >
                {H.ctaKedua}
              </a>
            </div>
          </div>

          <div className="lg:relative lg:z-[2]">
            <Panggung sectionRef={ref} />
          </div>
        </div>

        <Pita />
      </div>
      <div className="relative h-14 bg-white lg:h-16" />
    </section>
  );
}
