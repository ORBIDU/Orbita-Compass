import { StarShape, Starfield } from "@/components/landing/motion/Sky";

// Isi langit senja hero Eksplor: bintang di langit gelap, cincin orbit dengan
// planet kecil dan satelit, serta bintang kuning berkelip, supaya tetap membawa
// kesan "orbit". Semua gerakan memakai
// motion-safe (CSS) atau dimatikan saat pengguna meminta animasi dikurangi (SVG).

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function OrbitSystem({ className = "", planet = true }: { className?: string; /** false kalau tengahnya diisi maskot. */ planet?: boolean }) {
  const animate = !reduceMotion();
  const ring = "M20 70 A130 42 0 1 1 280 70 A130 42 0 1 1 20 70";
  return (
    <svg aria-hidden="true" viewBox="0 0 300 140" className={`pointer-events-none absolute overflow-visible ${className}`}>
      <defs>
        <linearGradient id="eks-planet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7FD3FF" />
          <stop offset="1" stopColor="#0965FA" />
        </linearGradient>
        <linearGradient id="eks-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFC94D" />
          <stop offset="1" stopColor="#FF7000" />
        </linearGradient>
      </defs>
      <g transform="rotate(-10 150 70)">
        <path d={ring} fill="none" stroke="white" strokeOpacity="0.8" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
        <path d="M45 70 A105 30 0 1 1 255 70 A105 30 0 1 1 45 70" fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="1.4" />
        {/* Planet bercincin di tengah orbit. */}
        {planet && (
          <>
            <circle cx="150" cy="70" r="17" fill="url(#eks-planet)" />
            <circle cx="144" cy="63" r="5" fill="white" fillOpacity="0.35" />
            <ellipse cx="150" cy="70" rx="29" ry="7" fill="none" stroke="url(#eks-sun)" strokeWidth="3" transform="rotate(-18 150 70)" />
          </>
        )}
        {/* Bulan kecil dan satelit yang mengelilingi orbit. */}
        <g>
          <circle r="6" fill="url(#eks-sun)" />
          {animate && <animateMotion dur="16s" repeatCount="indefinite" path={ring} />}
          {!animate && <animateMotion dur="1s" fill="freeze" keyPoints="0.15;0.15" keyTimes="0;1" calcMode="linear" path={ring} />}
        </g>
        <g>
          <rect x="-4" y="-3" width="8" height="6" rx="1.5" fill="white" />
          <rect x="-13" y="-2" width="7" height="4" rx="1" fill="#0965FA" />
          <rect x="6" y="-2" width="7" height="4" rx="1" fill="#0965FA" />
          {animate && <animateMotion dur="24s" begin="-9s" repeatCount="indefinite" rotate="auto" path="M45 70 A105 30 0 1 1 255 70 A105 30 0 1 1 45 70" />}
          {!animate && <animateMotion dur="1s" fill="freeze" keyPoints="0.6;0.6" keyTimes="0;1" calcMode="linear" path="M45 70 A105 30 0 1 1 255 70 A105 30 0 1 1 45 70" />}
        </g>
      </g>
    </svg>
  );
}

/** Bintang di langit malam hero Eksplor. Orbit dan maskot diatur di EksplorHero. */
export default function SkyLife() {
  return (
    <>
      <Starfield count={70} seed={21} maxTop={55} />
      {[
        { left: "30%", top: "12%", size: 14, delay: 0 },
        { left: "72%", top: "8%", size: 11, delay: -1.4 },
        { left: "90%", top: "30%", size: 10, delay: -2.6 },
        { left: "12%", top: "40%", size: 9, delay: -0.8 },
      ].map((s) => (
        <StarShape
          key={`${s.left}-${s.top}`}
          className="pointer-events-none absolute text-sun-2/90 motion-safe:animate-ob-twinkle"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}
    </>
  );
}
