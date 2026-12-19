import { StarShape, Starfield } from "@/components/landing/motion/Sky";

// Isi langit hero Eksplor: bintang di langit gelap dan bintang kuning berkelip.
// Gerakannya memakai motion-safe (CSS), jadi mati saat animasi dikurangi.

/** Bintang di langit malam hero Eksplor. */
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
