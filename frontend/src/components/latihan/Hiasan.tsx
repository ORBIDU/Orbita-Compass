import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";

// Hiasan halaman Latihan Soal: ikon dalam ubin berwarna yang melayang dan simbol
// matematika samar di latar. Gerakannya memakai motion-safe, jadi diam kalau
// pengguna meminta animasi dikurangi.

export type Warna = "orbit" | "sun" | "ungu" | "hijau" | "merah";

const WARNA: Record<Warna, string> = {
  orbit: "bg-gradient-orbit shadow-[0_14px_30px_rgba(9,101,250,0.35)]",
  sun: "bg-gradient-sun-x shadow-[0_14px_30px_rgba(255,112,0,0.35)]",
  ungu: "bg-gradient-to-br from-[#7C5CFF] to-[#B07CFF] shadow-[0_14px_30px_rgba(124,92,255,0.35)]",
  hijau: "bg-gradient-to-br from-[#0E9F6E] to-[#34C38F] shadow-[0_14px_30px_rgba(14,159,110,0.35)]",
  merah: "bg-gradient-to-br from-[#E0457B] to-[#FF8A65] shadow-[0_14px_30px_rgba(224,69,123,0.35)]",
};

/**
 * Ubin ikon yang melayang (pengganti benda 3D). `className` mengatur posisi dan
 * ukuran, `rot` kemiringan (derajat), `delay` menggeser irama melayangnya.
 * `keluar` (urutan 0, 1, ...) membuat ubin terbang keluar dari titik --dx/--dy
 * saat halaman dibuka; titiknya diisi komponen induk lewat atribut data-ubin.
 */
export function UbinIkon({
  icon: Icon,
  warna,
  className = "",
  delay = "0s",
  rot = 0,
  keluar,
}: {
  icon: LucideIcon;
  warna: Warna;
  className?: string;
  delay?: string;
  rot?: number;
  keluar?: number;
}) {
  const muncul = keluar !== undefined;
  return (
    <span
      aria-hidden="true"
      data-ubin={muncul ? "" : undefined}
      className={`pointer-events-none absolute ${muncul ? "motion-safe:animate-ob-keluar" : ""} ${className}`}
      style={muncul ? { animationDelay: `${200 + keluar * 90}ms` } : undefined}
    >
      <span
        className={`relative grid h-full w-full place-items-center rounded-[28%] text-white ring-1 ring-white/25 motion-safe:animate-ob-float ${WARNA[warna]}`}
        style={{ animationDelay: delay, rotate: rot ? `${rot}deg` : undefined }}
      >
        {/* Kilau di sudut kiri atas supaya terasa timbul. */}
        <span className="absolute left-[12%] top-[10%] h-[30%] w-[40%] rounded-full bg-white/30 blur-[3px]" />
        <Icon className="relative h-1/2 w-1/2" strokeWidth={2.2} />
      </span>
    </span>
  );
}

/**
 * Ikon 3D (gambar PNG/WebP transparan) yang melayang, tanpa ubin di belakangnya.
 * Prop sama dengan UbinIkon: posisi/ukuran lewat `className`, `rot`, `delay`, `keluar`.
 */
export function IkonMelayang({
  src,
  className = "",
  delay = "0s",
  rot = 0,
  keluar,
}: {
  src: string;
  className?: string;
  delay?: string;
  rot?: number;
  keluar?: number;
}) {
  const muncul = keluar !== undefined;
  return (
    <span
      aria-hidden="true"
      data-ubin={muncul ? "" : undefined}
      className={`pointer-events-none absolute ${muncul ? "motion-safe:animate-ob-keluar" : ""} ${className}`}
      style={muncul ? { animationDelay: `${200 + keluar * 90}ms` } : undefined}
    >
      <img
        src={src}
        alt=""
        draggable={false}
        className="h-full w-full select-none object-contain drop-shadow-[0_14px_22px_rgba(4,12,40,0.45)] motion-safe:animate-ob-float"
        style={{ animationDelay: delay, rotate: rot ? `${rot}deg` : undefined }}
      />
    </span>
  );
}

const SIMBOL = ["π", "√x", "Σ", "x²", "%", "Δ", "A+", "∞", "÷", "f(x)"];

/** Simbol matematika samar yang tersebar di latar section. */
export function SimbolLatar({ posisi, className = "text-orbit-2/15" }: { posisi: [number, number][]; className?: string }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 select-none overflow-hidden">
      {posisi.map(([left, top], i) => {
        const style: CSSProperties = { left: `${left}%`, top: `${top}%`, transform: `rotate(${((i * 37) % 30) - 15}deg)` };
        return (
          <span key={i} className={`absolute text-xl font-bold lg:text-3xl ${className}`} style={style}>
            {SIMBOL[i % SIMBOL.length]}
          </span>
        );
      })}
    </span>
  );
}
