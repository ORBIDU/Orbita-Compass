import type { CSSProperties } from "react";
import { StarShape } from "@/components/landing/motion/Sky";
import Cloud from "@/components/landing/motion/Cloud";
import matahari from "@/assets/publik/jurusan/jurusan-matahari.svg";
import bukitKiri from "@/assets/publik/jurusan/jurusan-bukit-kiri.svg";
import pohonGelapKanan from "@/assets/publik/jurusan/jurusan-pohon-gelap-kanan.svg";
import pohonGelapTengah from "@/assets/publik/jurusan/jurusan-pohon-gelap-tengah.svg";
import bukitBiru from "@/assets/publik/jurusan/jurusan-bukit-biru.svg";
import pohonKanan from "@/assets/publik/jurusan/jurusan-pohon-kanan.svg";
import pohonKiri from "@/assets/publik/jurusan/jurusan-pohon-kiri.svg";
import pohonKecil from "@/assets/publik/jurusan/jurusan-pohon-kecil.svg";

/** Posisi dalam persen "panggung" 1730 × 700 (hero desain, y 99–799). */
const at = (x: number, y: number, w: number): CSSProperties => ({
  left: `${(x / 1730) * 100}%`,
  top: `${((y - 99) / 700) * 100}%`,
  width: `${(w / 1730) * 100}%`,
});

/** Bintang kuning samar dari desain (x, y, lebar, jeda animasi). */
const STARS: [number, number, number, string][] = [
  [1633, 697, 54, "0s"],
  [506, 217, 34, "-1.1s"],
  [126, 181, 34, "-2.3s"],
  [160, 672, 34, "-0.6s"],
  [1208, 664, 34, "-1.8s"],
  [1096, 420, 21, "-2.9s"],
];

const IMG = "pointer-events-none absolute h-auto max-w-none select-none";
const SWAY = "origin-bottom motion-safe:animate-ob-goyang";

/** Bulan purnama pucat dengan kawah dan cahaya lembut, pengganti matahari di hero malam. */
export function Moon({ style, className = "absolute" }: { style?: CSSProperties; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="778 280 541 541" className={`pointer-events-none h-auto max-w-none select-none motion-safe:animate-ob-denyut ${className}`} style={style}>
      <defs>
        <radialGradient id="eks-bulan" cx="0.38" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FFFBEA" />
          <stop offset="0.7" stopColor="#F3E7BF" />
          <stop offset="1" stopColor="#DCCB95" />
        </radialGradient>
        <radialGradient id="eks-bulan-cahaya" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.45" stopColor="#FFF4CF" stopOpacity="0.4" />
          <stop offset="1" stopColor="#FFF4CF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="1045.5" cy="561.5" r="260" fill="url(#eks-bulan-cahaya)" />
      <circle cx="1045.5" cy="561.5" r="137.5" fill="url(#eks-bulan)" />
      <g fill="#C9B57A" fillOpacity="0.45">
        <circle cx="1000" cy="520" r="22" />
        <circle cx="1088" cy="500" r="13" />
        <circle cx="1075" cy="595" r="28" />
        <circle cx="990" cy="610" r="10" />
      </g>
    </svg>
  );
}

/**
 * Ilustrasi pagi dari desain Eksplor Jurusan (docs/design/publik/EksplorJurusan-Desktop.jpg):
 * matahari, awan, bukit, dan pohon. Bentuk dan posisi sama dengan desain; lapisannya
 * diambil dari SVG desain apa adanya. Dipakai hero Eksplor Jurusan/Kampus dan halaman detailnya.
 */
export default function HeroArt({
  className,
  malam = false,
  bulan = "kanan",
}: {
  className: string;
  /** Versi malam: bulan menggantikan matahari, tanpa awan. */
  malam?: boolean;
  /** Letak bulan di versi malam: kanan (halaman detail, di belakang pohon), atau "luar" kalau bulan dipasang sendiri oleh hero. */
  bulan?: "kanan" | "luar";
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute aspect-[1730/700] ${className}`}>
      {malam ? (
        bulan === "kanan" && <Moon style={at(1080, 150, 280)} />
      ) : (
        <img src={matahari} alt="" className="absolute h-auto max-w-none select-none motion-safe:animate-ob-denyut" style={at(778, 280, 541)} />
      )}
      <img src={bukitKiri} alt="" className={IMG} style={at(0, 213, 905)} />
      <img src={pohonGelapKanan} alt="" className={`${IMG} ${SWAY} [animation-duration:7s]`} style={at(1285, 163, 312)} />
      <img src={pohonGelapTengah} alt="" className={`${IMG} ${SWAY} [animation-delay:-2.5s]`} style={at(784, 330, 174)} />
      <img src={bukitBiru} alt="" className={IMG} style={at(506, 481, 1225)} />
      {/* Hero ringkas memotong langit atas, jadi awan diletakkan di depan matahari dan bukit supaya tetap terlihat. */}
      {!malam && <Cloud className="opacity-95 [animation-duration:18s]" style={at(940, 430, 400)} />}
      {!malam && <Cloud className="opacity-90 [animation-direction:alternate-reverse]" style={at(1290, 520, 340)} />}
      <img src={pohonKanan} alt="" className={`${IMG} ${SWAY} [animation-delay:-1s]`} style={at(1575, 330, 128)} />
      <img src={pohonKiri} alt="" className={`${IMG} ${SWAY} [animation-delay:-3.2s]`} style={at(546, 450, 128)} />
      <img src={pohonKecil} alt="" className={`${IMG} ${SWAY} [animation-delay:-1.7s] [animation-duration:6s]`} style={at(723, 344, 105)} />
      {STARS.map(([x, y, w, delay]) => (
        <StarShape key={`${x}-${y}`} className="absolute text-sun-2/50 motion-safe:animate-ob-kelip" style={{ ...at(x, y, w), animationDelay: delay }} />
      ))}
    </div>
  );
}
