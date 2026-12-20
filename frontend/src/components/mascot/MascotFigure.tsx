import { useId } from "react";

interface MascotFigureProps {
  /** Geser pupil mata (satuan gambar), untuk efek "melihat". */
  lookX?: number;
  lookY?: number;
  /** Kemiringan badan dalam derajat. */
  tilt?: number;
  /** Animasi melayang dan berkedip (otomatis mati jika prefers-reduced-motion). */
  animated?: boolean;
  /** Cincin gradient oranye (hero) atau dua warna polos (versi kecil). */
  ring?: "gradient" | "solid";
  /** Bentuk mulut. Bawaan senyum kecil. */
  mouth?: MascotMouth;
  /** Bentuk mata. Bawaan mata hitam berkilau (bisa berkedip). */
  eyes?: MascotEyes;
}

export type MascotMouth = "senyum" | "buka" | "lebar" | "o" | "gelombang";
export type MascotEyes = "normal" | "kaget" | "pusing" | "api" | "senang";

const EYE_X = [277, 363];

/** Mata selain bawaan: kaget (bulat besar), pusing (spiral berputar), api (semangat), senang (^-^). */
function SpecialEyes({ shape }: { shape: Exclude<MascotEyes, "normal"> }) {
  if (shape === "kaget") {
    return (
      <g>
        {EYE_X.map((x) => (
          <g key={x}>
            <circle cx={x} cy="256" r="21" strokeWidth="3" className="fill-white stroke-space-2" />
            <circle cx={x} cy="256" r="7" className="fill-black" />
          </g>
        ))}
      </g>
    );
  }
  if (shape === "pusing") {
    return (
      <g>
        {EYE_X.map((x) => (
          <g key={x} className="origin-center [transform-box:fill-box] motion-safe:animate-ob-putar">
            <path
              d={`M${x} 258 m-15 0 a15 15 0 1 1 30 0 a11 11 0 1 1 -22 0 a7 7 0 1 1 14 0 a3 3 0 1 1 -6 0`}
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="stroke-space-2"
            />
          </g>
        ))}
      </g>
    );
  }
  if (shape === "senang") {
    // Mata melengkung ke atas seperti ^-^
    return (
      <g>
        {EYE_X.map((x) => (
          <path key={x} d={`M${x - 16} 264 Q${x} 238 ${x + 16} 264`} fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-space-2" />
        ))}
      </g>
    );
  }
  // Api: mata menyala seperti nyala api kecil
  return (
    <g>
      {EYE_X.map((x) => (
        <g key={x} className="origin-bottom [transform-box:fill-box] motion-safe:animate-ob-api">
          <path d={`M${x} 228 C${x - 16} 246 ${x - 20} 262 ${x} 274 C${x + 20} 262 ${x + 14} 246 ${x + 5} 240 C${x + 4} 250 ${x - 2} 252 ${x} 228 Z`} className="fill-sun-1" />
          <path d={`M${x} 246 C${x - 9} 256 ${x - 10} 266 ${x} 272 C${x + 10} 266 ${x + 8} 256 ${x + 3} 252 C${x + 2} 258 ${x - 1} 259 ${x} 246 Z`} className="fill-sun-2" />
        </g>
      ))}
    </g>
  );
}

/** Mulut maskot. Semua berpusat di sekitar (320, 280). */
function Mouth({ shape }: { shape: MascotMouth }) {
  switch (shape) {
    case "buka":
      // Senyum terbuka dengan lidah kecil
      return (
        <g>
          <path d="M305 274 Q320 300 335 274 Z" strokeLinejoin="round" strokeWidth="3" className="fill-space-2 stroke-space-2" />
          <ellipse cx="320" cy="288" rx="7" ry="4" className="fill-mascot-tongue" />
        </g>
      );
    case "lebar":
      return <path d="M300 273 Q320 294 340 273" fill="none" strokeWidth="4.5" strokeLinecap="round" className="stroke-space-2" />;
    case "o":
      return <ellipse cx="320" cy="282" rx="7" ry="8.5" className="fill-space-2" />;
    case "gelombang":
      // Mulut bergelombang (pusing)
      return <path d="M303 281 q4.25 -6 8.5 0 t8.5 0 t8.5 0 t8.5 0" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="stroke-space-2" />;
    default:
      return <path d="M307 276 Q320 289 333 276" fill="none" strokeWidth="4.5" strokeLinecap="round" className="stroke-space-2" />;
  }
}

// Maskot ORBIDU versi SVG dari desain. Koordinatnya mengikuti desain:
// badan berpusat di (320, 270). Komponen ini hanya menggambar <g>, jadi
// harus diletakkan di dalam <svg> yang mengatur viewBox-nya.
export default function MascotFigure({ lookX = 0, lookY = 0, tilt = 0, animated = true, ring = "gradient", mouth = "senyum", eyes = "normal" }: MascotFigureProps) {
  const id = useId().replace(/:/g, "");
  const bodyId = `mascot-body-${id}`;
  const ringId = `mascot-ring-${id}`;
  const frontId = `mascot-front-${id}`;
  const ringBack = ring === "gradient" ? { stroke: `url(#${ringId})` } : { className: "stroke-sun-1" };
  const ringFront = ring === "gradient" ? { stroke: `url(#${ringId})` } : { className: "stroke-sun-2" };

  return (
    <g>
      <defs>
        <radialGradient id={bodyId} cx="0.38" cy="0.3" r="0.8">
          <stop offset="0" className="[stop-color:theme(colors.mascot.light)]" />
          <stop offset="0.5" className="[stop-color:theme(colors.mascot.mid)]" />
          <stop offset="1" className="[stop-color:theme(colors.mascot.dark)]" />
        </radialGradient>
        <linearGradient id={ringId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" className="[stop-color:theme(colors.sun-1)]" />
          <stop offset="1" className="[stop-color:theme(colors.sun-2)]" />
        </linearGradient>
        <clipPath id={frontId}>
          <rect x="100" y="285" width="440" height="140" />
        </clipPath>
      </defs>

      <g className={animated ? "motion-safe:animate-ob-float" : undefined}>
        <g transform={`rotate(${tilt} 320 270)`}>
          {/* Cincin bagian belakang */}
          <g transform="rotate(-16 320 285)">
            <ellipse cx="320" cy="285" rx="172" ry="40" fill="none" strokeWidth="16" {...ringBack} />
          </g>
          {/* Badan */}
          <circle cx="320" cy="270" r="110" fill={`url(#${bodyId})`} />
          <circle cx="320" cy="270" r="109" fill="none" strokeWidth="2" className="stroke-mascot-highlight [stroke-opacity:0.45]" />
          <ellipse cx="280" cy="208" rx="34" ry="16" transform="rotate(-30 280 208)" className="fill-white [fill-opacity:0.28]" />
          {/* Topi wisuda */}
          <path d="M262 180 L378 180 L374 210 Q320 226 266 210 Z" className="fill-space-2" />
          <polygon points="236,172 320,144 404,172 320,200" className="fill-mascot-cap" />
          <circle cx="320" cy="172" r="5" className="fill-sun-1" />
          <path d="M320 172 Q370 178 386 192 L388 226" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-sun-1" />
          <rect x="382" y="222" width="12" height="18" rx="4" className="fill-sun-2" />
          {/* Wajah dari desain maskot terbaru: mata hitam berkilau, pipi biru muda, senyum kecil. */}
          {eyes === "normal" ? (
            <g className={animated ? "origin-center [transform-box:fill-box] motion-safe:animate-ob-blink" : undefined}>
              <g style={{ transform: `translate(${lookX * 0.6}px, ${lookY * 0.6}px)`, transition: "transform 0.5s ease" }}>
                <circle cx="277" cy="258" r="17" className="fill-black" />
                <circle cx="363" cy="258" r="17" className="fill-black" />
                <circle cx="282" cy="251.5" r="6" className="fill-white" />
                <circle cx="368" cy="251.5" r="6" className="fill-white" />
                <circle cx="273" cy="263" r="2.8" className="fill-white" />
                <circle cx="359" cy="263" r="2.8" className="fill-white" />
              </g>
            </g>
          ) : (
            <SpecialEyes shape={eyes} />
          )}
          <ellipse cx="247" cy="277" rx="13" ry="6.5" className="fill-mascot-cheek [fill-opacity:0.55]" />
          <ellipse cx="393" cy="277" rx="13" ry="6.5" className="fill-mascot-cheek [fill-opacity:0.55]" />
          <Mouth shape={mouth} />
          {/* Cincin bagian depan (menutupi bawah badan) */}
          <g transform="rotate(-16 320 285)">
            <ellipse cx="320" cy="285" rx="172" ry="40" fill="none" strokeWidth="16" clipPath={`url(#${frontId})`} {...ringFront} />
          </g>
        </g>
      </g>
    </g>
  );
}
