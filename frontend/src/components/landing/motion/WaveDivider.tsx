import { useRef } from "react";
import OrbitWalker from "./OrbitWalker";
import { StarShape } from "./Sky";

// Ukuran viewBox SVG gelombang. Garis orbit digambar di koordinat ini.
const VIEW_W = 1440;
const VIEW_H = 120;
const ORBIT_D = "M0,92 C240,40 480,112 720,72 C960,32 1200,128 1440,62";

/**
 * Hiasan pembatas di atas section berlatar abu-abu muda: tepi putih
 * bergelombang dari section sebelumnya, garis orbit putus-putus yang mengalir
 * pelan dengan maskot yang berjalan di atasnya (OrbitWalker), dan beberapa bintang kecil.
 * Pasang di dalam section yang `relative`.
 */
export default function WaveDivider() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[150px] lg:h-[200px]">
      <svg ref={svgRef} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[64px] w-full lg:h-[110px]">
        <path d="M0,0 H1440 V38 C1200,108 960,6 720,48 C480,90 240,16 0,70 Z" className="fill-white" />
        <path
          ref={pathRef}
          d={ORBIT_D}
          fill="none"
          strokeWidth="3"
          strokeDasharray="1 14"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="stroke-orbit-2/50 motion-safe:animate-ob-flow"
        />
      </svg>
      <StarShape className="absolute left-[8%] top-[78px] h-4 w-4 text-sun-2 motion-safe:animate-ob-twinkle lg:top-[130px] lg:h-5 lg:w-5" />
      <StarShape className="absolute left-[46%] top-[96px] hidden h-3 w-3 text-orbit-2/70 [animation-delay:-1.4s] motion-safe:animate-ob-twinkle sm:block lg:top-[150px]" />
      <StarShape className="absolute right-[10%] top-[70px] h-3.5 w-3.5 text-sun-2 [animation-delay:-2.6s] motion-safe:animate-ob-twinkle lg:top-[120px] lg:h-4 lg:w-4" />
      <StarShape className="absolute left-[24%] top-[118px] hidden h-2.5 w-2.5 text-orbit-1/60 [animation-delay:-3.2s] motion-safe:animate-ob-twinkle lg:block lg:top-[175px]" />
      <StarShape className="absolute right-[38%] top-[60px] hidden h-3 w-3 text-sun-1/80 [animation-delay:-0.8s] motion-safe:animate-ob-twinkle lg:block lg:top-[100px]" />
      <OrbitWalker svgRef={svgRef} pathRef={pathRef} viewW={VIEW_W} viewH={VIEW_H} />
    </div>
  );
}
