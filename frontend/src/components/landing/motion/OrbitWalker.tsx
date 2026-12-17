import { useEffect, useRef, useState, type RefObject } from "react";
import MascotFigure, { type MascotEyes, type MascotMouth } from "@/components/mascot/MascotFigure";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Maskot kecil yang berjalan di garis orbit (dipakai WaveDivider).
 *
 * Selalu berjalan terus dari kiri ke kanan dengan kecepatan tetap (tidak pernah
 * berhenti atau berbalik): masuk dari tepi kiri, keluar di tepi kanan, lalu
 * muncul lagi dari kiri. Di tengah perjalanan terjadi satu kejadian sambil tetap
 * berjalan. Kejadiannya diacak (tidak sama dua kali berturut-turut):
 * - meteor: kaget kejatuhan meteor kecil, lalu pusing.
 * - teman: planet lain turun dan mereka belajar bersama.
 * - semangat: belajar sendiri dengan mata berapi-api.
 * Saat berjalan, mulutnya berganti setiap 2 detik.
 *
 * Berhenti saat tidak terlihat. Kalau pengguna meminta animasi dikurangi,
 * maskot diam di satu titik tanpa kejadian.
 */

type Kejadian = "meteor" | "teman" | "semangat";
type Tahap = "masuk" | "jatuh" | "kaget" | "pusing" | "bareng" | "pisah" | "api" | "keluar" | "jeda";

const KEJADIAN: Kejadian[] = ["meteor", "teman", "semangat"];
const T_MASUK = 6000;
const T_KEJADIAN = 5200;
const T_KELUAR = 6000;
const T_JEDA = 1200;
const T_JALAN = T_MASUK + T_KEJADIAN + T_KELUAR;
const T_TRIP = T_JALAN + T_JEDA;
/** Mulai dan akhir perjalanan di garis (di luar 0–1 = di luar layar). */
const P_AWAL = -0.1;
const P_AKHIR = 1.12;
const MULUT_JALAN: MascotMouth[] = ["senyum", "lebar", "buka"];

// viewBox gambar maskot + kejadian. Maskot berpusat di (320, 270); titik
// (320, 300) ditaruh tepat di garis supaya cincinnya seolah menapak.
const VB = { x: 110, y: 40, w: 560, h: 340 };
const ANCHOR = { x: 320, y: 300 };

function pilihKejadian(sebelumnya: Kejadian | null): Kejadian {
  const pilihan = KEJADIAN.filter((k) => k !== sebelumnya);
  return pilihan[Math.floor(Math.random() * pilihan.length)];
}

interface Keadaan {
  kejadian: Kejadian;
  tahap: Tahap;
  /** Hitungan detak untuk mulut (berganti tiap 2 detik saat jalan, 0,6 detik saat mengobrol). */
  detak: number;
}

function hitungTahap(kejadian: Kejadian, t: number): { tahap: Tahap; p: number; detak: number } {
  if (t >= T_JALAN) return { tahap: "jeda", p: P_AKHIR, detak: 0 };
  // Kecepatan tetap sepanjang perjalanan.
  const p = P_AWAL + (P_AKHIR - P_AWAL) * (t / T_JALAN);
  if (t < T_MASUK) {
    return { tahap: "masuk", p, detak: Math.floor(t / 2000) };
  }
  if (t < T_MASUK + T_KEJADIAN) {
    const e = t - T_MASUK;
    let tahap: Tahap = "api";
    if (kejadian === "meteor") tahap = e < 700 ? "jatuh" : e < 1500 ? "kaget" : "pusing";
    if (kejadian === "teman") tahap = e < T_KEJADIAN - 700 ? "bareng" : "pisah";
    return { tahap, p, detak: Math.floor(e / 600) };
  }
  const o = t - T_MASUK - T_KEJADIAN;
  let tahap: Tahap = "keluar";
  if (kejadian === "meteor" && o < 1600) tahap = "pusing";
  if (kejadian === "semangat" && o < 2200) tahap = "api";
  return { tahap, p, detak: Math.floor(o / 2000) };
}

/** Buku terbuka kecil. */
function Buku({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="origin-center [transform-box:fill-box] motion-safe:animate-ob-pop">
        <path d="M0 -4 Q-24 -14 -46 -6 L-46 26 Q-24 18 0 28 Z" strokeWidth="3" strokeLinejoin="round" className="fill-white stroke-orbit-1" />
        <path d="M0 -4 Q24 -14 46 -6 L46 26 Q24 18 0 28 Z" strokeWidth="3" strokeLinejoin="round" className="fill-white stroke-orbit-1" />
        <path d="M-38 4 Q-22 -2 -8 4 M-38 13 Q-22 7 -8 13 M8 4 Q22 -2 38 4 M8 13 Q22 7 38 13" fill="none" strokeWidth="2" className="stroke-orbit-1/40" />
      </g>
    </g>
  );
}

/** Bintang lima sudut kecil, berpusat di (0, 0). */
function Bintang({ x, y, r = 10, className = "fill-sun-2" }: { x: number; y: number; r?: number; className?: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} className={className} />;
}

/** Planet teman (oranye) yang ikut belajar. */
function PlanetTeman({ pergi, bicara }: { pergi: boolean; bicara: boolean }) {
  return (
    <g transform="translate(585 250)">
      <g className={pergi ? "motion-safe:animate-ob-naik-pergi" : "motion-safe:animate-ob-turun"}>
        <g transform="rotate(14)">
          <ellipse rx="80" ry="18" fill="none" strokeWidth="9" className="stroke-orbit-2" />
        </g>
        <circle r="52" className="fill-sun-1" />
        <ellipse cx="-18" cy="-26" rx="16" ry="8" transform="rotate(-30 -18 -26)" className="fill-white [fill-opacity:0.35]" />
        <circle cx="-17" cy="-4" r="8" className="fill-black" />
        <circle cx="17" cy="-4" r="8" className="fill-black" />
        <circle cx="-14" cy="-7" r="3" className="fill-white" />
        <circle cx="20" cy="-7" r="3" className="fill-white" />
        {bicara ? (
          <ellipse cx="0" cy="14" rx="6" ry="6" className="fill-space-2" />
        ) : (
          <path d="M-8 11 Q0 19 8 11" fill="none" strokeWidth="3.5" strokeLinecap="round" className="stroke-space-2" />
        )}
        <g transform="rotate(14)">
          <path d="M-80 0 A80 18 0 0 0 80 0" fill="none" strokeWidth="9" className="stroke-orbit-2" />
        </g>
      </g>
    </g>
  );
}

function wajah(k: Keadaan): { eyes: MascotEyes; mouth: MascotMouth; lookX: number; lookY: number } {
  switch (k.tahap) {
    case "jatuh":
      return { eyes: "normal", mouth: "o", lookX: 7, lookY: -8 };
    case "kaget":
      return { eyes: "kaget", mouth: "o", lookX: 0, lookY: 0 };
    case "pusing":
      return { eyes: "pusing", mouth: "gelombang", lookX: 0, lookY: 0 };
    case "bareng":
      return { eyes: "normal", mouth: k.detak % 2 === 0 ? "buka" : "senyum", lookX: 8, lookY: 2 };
    case "pisah":
      return { eyes: "normal", mouth: "lebar", lookX: 6, lookY: -6 };
    case "api":
      return { eyes: "api", mouth: "lebar", lookX: 0, lookY: 0 };
    default:
      return { eyes: "normal", mouth: MULUT_JALAN[k.detak % MULUT_JALAN.length], lookX: 0, lookY: 0 };
  }
}

export default function OrbitWalker({ svgRef, pathRef, viewW, viewH }: { svgRef: RefObject<SVGSVGElement | null>; pathRef: RefObject<SVGPathElement | null>; viewW: number; viewH: number }) {
  const reduced = useReducedMotion();
  const walkerRef = useRef<HTMLDivElement>(null);
  const [keadaan, setKeadaan] = useState<Keadaan>({ kejadian: "semangat", tahap: "masuk", detak: 0 });

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const walker = walkerRef.current;
    if (!svg || !path || !walker) return;
    const len = path.getTotalLength();

    /** Titik di garis; di luar 0–1 garis diperpanjang lurus ke samping (untuk masuk/keluar layar). */
    function place(p: number) {
      const box = svg!.getBoundingClientRect();
      const sx = box.width / viewW;
      const sy = box.height / viewH;
      const pt = path!.getPointAtLength(Math.min(1, Math.max(0, p)) * len);
      const extra = p < 0 ? p * viewW : p > 1 ? (p - 1) * viewW : 0;
      const k = walker!.offsetWidth / VB.w;
      walker!.style.transform = `translate(${(pt.x + extra) * sx - (ANCHOR.x - VB.x) * k}px, ${pt.y * sy - (ANCHOR.y - VB.y) * k}px)`;
    }

    if (reduced) {
      place(0.2);
      setKeadaan({ kejadian: "semangat", tahap: "masuk", detak: 0 });
      return;
    }

    let raf = 0;
    let visible = true;
    let last = performance.now();
    let elapsed = 0;
    let trip = 0;
    let kejadian = pilihKejadian(null);
    let lastKey = "";

    const tick = (now: number) => {
      elapsed += Math.min(100, now - last); // lompatan besar (tab tersembunyi) tidak dihitung
      last = now;
      const nTrip = Math.floor(elapsed / T_TRIP);
      if (nTrip !== trip) {
        trip = nTrip;
        kejadian = pilihKejadian(kejadian);
      }
      const { tahap, p, detak } = hitungTahap(kejadian, elapsed % T_TRIP);
      place(p);
      const key = `${kejadian}|${tahap}|${detak}`;
      if (key !== lastKey) {
        lastKey = key;
        setKeadaan({ kejadian, tahap, detak });
      }
      if (visible) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(svg);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduced, svgRef, pathRef, viewW, viewH]);

  const { tahap, kejadian } = keadaan;
  const face = wajah(keadaan);

  return (
    <div ref={walkerRef} className="absolute left-0 top-0 w-[82px] will-change-transform lg:w-[112px]">
      <div className={tahap === "kaget" ? "motion-safe:animate-ob-guncang" : undefined}>
        <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="h-auto w-full overflow-visible">
          {/* Semangat: kilau di sekitar kepala */}
          {tahap === "api" && (
            <g>
              <Bintang x={190} y={170} r={14} />
              <Bintang x={460} y={150} r={11} />
              <Bintang x={470} y={230} r={8} className="fill-orbit-2" />
            </g>
          )}

          <MascotFigure ring="solid" eyes={face.eyes} mouth={face.mouth} lookX={face.lookX} lookY={face.lookY} />

          {/* Meteor: jatuh ke kepala, lalu percikan saat kena */}
          {tahap === "jatuh" && (
            <g transform="translate(372 168)">
              <g className="motion-safe:animate-ob-tabrak">
                <path d="M0 0 L80 -70" strokeWidth="9" strokeLinecap="round" className="stroke-sun-2/60" />
                <circle r="14" className="fill-sun-1" />
                <circle r="7" className="fill-sun-2" />
              </g>
            </g>
          )}
          {tahap === "kaget" && (
            <g transform="translate(372 166)">
              <g className="origin-center [transform-box:fill-box] motion-safe:animate-ob-pop">
                <Bintang x={0} y={0} r={26} />
                <Bintang x={0} y={0} r={12} className="fill-white" />
              </g>
            </g>
          )}
          {/* Pusing: bintang berputar di atas kepala */}
          {tahap === "pusing" && (
            <g transform="translate(320 146) scale(1 0.38)">
              <g className="origin-center [transform-box:fill-box] motion-safe:animate-ob-putar-pelan">
                <circle r="78" fill="none" />
                <Bintang x={78} y={0} r={16} />
                <Bintang x={-39} y={67} r={16} className="fill-orbit-2" />
                <Bintang x={-39} y={-67} r={16} />
              </g>
            </g>
          )}

          {/* Belajar bareng planet teman */}
          {kejadian === "teman" && (tahap === "bareng" || tahap === "pisah") && (
            <>
              <PlanetTeman pergi={tahap === "pisah"} bicara={tahap === "bareng" && keadaan.detak % 2 === 1} />
              {tahap === "bareng" && <Buku x={460} y={312} s={1.2} />}
            </>
          )}
          {/* Belajar sendiri: buku di depan badan */}
          {kejadian === "semangat" && tahap === "api" && <Buku x={320} y={318} s={1.6} />}
        </svg>
      </div>
    </div>
  );
}
