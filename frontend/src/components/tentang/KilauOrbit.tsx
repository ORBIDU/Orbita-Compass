import { useId, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Hiasan untuk ilustrasi hero Tentang Kami: kilau cahaya yang mengorbit pada elips
 * miring tak terlihat di sekeliling gambar, plus kerlip kecil di tepinya.
 * Orbit digambar dua lapis dengan jalur yang sama: lapisan belakang (separuh atas
 * elips) di bawah gambar, lapisan depan (separuh bawah) di atas gambar, jadi kilau
 * tampak lewat di belakang lalu di depan anak-anak. Koordinat mengikuti gambar 1200x808.
 * Animasi dikurangi: kilau orbit tidak tampil, kerlip diam.
 */

const PUSAT = { x: 600, y: 470 };
const JALUR = `M ${PUSAT.x - 570} ${PUSAT.y} A 570 150 0 1 1 ${PUSAT.x + 570} ${PUSAT.y} A 570 150 0 1 1 ${PUSAT.x - 570} ${PUSAT.y}`;
const DURASI = 10;

/** Bintang empat sudut seperti kilau, berpusat di (0,0), lebar 28. */
const KILAU = "M0,-14 C1.6,-4 4,-1.6 14,0 C4,1.6 1.6,4 0,14 C-1.6,4 -4,1.6 -14,0 C-4,-1.6 -1.6,-4 0,-14Z";

/** Kilau yang mengorbit: skala dan warna berbeda supaya tidak seragam. */
const ORBIT = [
  { s: 2.4, warna: "#FFFFFF" },
  { s: 1.3, warna: "#F1AD00" },
  { s: 1.9, warna: "#00B2DD" },
  { s: 1, warna: "#FFFFFF" },
  { s: 2.1, warna: "#F1AD00" },
  { s: 1.2, warna: "#00B2DD" },
  { s: 1.7, warna: "#FFFFFF" },
  { s: 0.9, warna: "#F1AD00" },
  { s: 1.5, warna: "#FFFFFF" },
  { s: 1.1, warna: "#00B2DD" },
];

/** Kerlip diam di tepi gambar (posisi dalam % gambar), jauh dari wajah. */
const KERLIP = [
  { x: 6, y: 10, w: 36, warna: "text-sun-2", d: 0 },
  { x: 0, y: 46, w: 24, warna: "text-white", d: 1.4 },
  { x: 14, y: 96, w: 32, warna: "text-orbit-2", d: 2.6 },
  { x: 46, y: 2, w: 24, warna: "text-white", d: 0.8 },
  { x: 60, y: 98, w: 40, warna: "text-sun-2", d: 3.1 },
  { x: 96, y: 22, w: 28, warna: "text-white", d: 2 },
  { x: 99, y: 64, w: 36, warna: "text-orbit-2", d: 0.4 },
  { x: 82, y: 2, w: 20, warna: "text-sun-2", d: 1.8 },
];

function Lapisan({ bagian, id, className }: { bagian: "belakang" | "depan"; id: string; className: string }) {
  const potong = `${id}-${bagian}`;
  return (
    <svg viewBox="0 0 1200 808" aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}>
      <defs>
        <clipPath id={potong} clipPathUnits="userSpaceOnUse">
          {bagian === "belakang" ? <rect x="-400" y="-600" width="2000" height={PUSAT.y + 600} /> : <rect x="-400" y={PUSAT.y} width="2000" height="1000" />}
        </clipPath>
      </defs>
      <g transform={`rotate(-9 ${PUSAT.x} ${PUSAT.y})`}>
        <g clipPath={`url(#${potong})`} style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,0.95)) drop-shadow(0 0 22px rgba(0,178,221,0.6))" }}>
          {ORBIT.map((k, i) => (
            <g key={i}>
              <animateMotion dur={`${DURASI}s`} repeatCount="indefinite" path={JALUR} begin={`${(-i * DURASI) / ORBIT.length}s`} />
              <g transform={`scale(${k.s})`}>
                <path d={KILAU} fill={k.warna} className="origin-center [transform-box:fill-box] animate-ob-twinkle" style={{ animationDelay: `${-i * 0.6}s` }} />
              </g>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

export default function KilauOrbit({ children }: { children: ReactNode }) {
  const id = useId().replace(/:/g, "");
  const diam = useReducedMotion();

  return (
    <div className="relative">
      {!diam && <Lapisan bagian="belakang" id={id} className="z-0" />}
      <div className="relative z-[1]">{children}</div>
      {!diam && <Lapisan bagian="depan" id={id} className="z-[2]" />}
      {KERLIP.map((k, i) => (
        <svg
          key={i}
          viewBox="-14 -14 28 28"
          aria-hidden="true"
          className={`pointer-events-none absolute z-[2] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_8px_currentColor] ${k.warna}`}
          style={{ left: `${k.x}%`, top: `${k.y}%`, width: k.w, height: k.w }}
        >
          <path d={KILAU} fill="currentColor" className="origin-center [transform-box:fill-box] motion-safe:animate-ob-twinkle" style={{ animationDelay: `${k.d}s` }} />
        </svg>
      ))}
    </div>
  );
}
