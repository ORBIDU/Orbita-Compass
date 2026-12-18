import { BookOpen, Landmark, type LucideIcon } from "lucide-react";
import { angka } from "@/content/kampus";
import Cloud from "../motion/Cloud";

/**
 * Hiasan hero beranda: kartu angka, bukit di belakang sekolah, dan awan depan
 * yang menutup tepi bawah gambar siswa. Bukit dan awan dekoratif (aria-hidden).
 */

/** Kartu angka kaca yang melayang di panel angkasa. Tidak tampil sebelum datanya ada. */
export function KartuAngka({ icon: Icon, value, label, className = "" }: { icon: LucideIcon; value: number; label: string; className?: string }) {
  return (
    <div className={`absolute flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 py-2 pl-2 pr-4 text-white shadow-[0_12px_30px_rgba(5,12,32,0.35)] backdrop-blur motion-safe:animate-ob-melayang ${className}`}>
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-orbit">
        <Icon size={18} />
      </span>
      <span className="leading-tight">
        <span className="block text-base font-bold xl:text-lg">{angka(value)}</span>
        <span className="block text-[11px] text-white/75 xl:text-xs">{label}</span>
      </span>
    </div>
  );
}
export const IKON_STAT = { kampus: Landmark, prodi: BookOpen };

/** Bukit pastel di belakang sekolah dan siswa, supaya latarnya tidak putih polos. */
export function BukitBelakang({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <div className="absolute inset-x-[8%] bottom-0 top-[-30%] rounded-[50%] bg-orbit-2/15 blur-3xl" />
      <svg viewBox="0 0 1000 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="hero-bukit-jauh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E3EEFF" />
            <stop offset="1" stopColor="#F3F8FF" />
          </linearGradient>
          <linearGradient id="hero-bukit-dekat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#CFE6FF" />
            <stop offset="1" stopColor="#EAF4FF" />
          </linearGradient>
        </defs>
        <path d="M0 120 C 140 60, 260 70, 380 110 S 640 40, 780 80 S 940 120, 1000 90 V260 H0Z" fill="url(#hero-bukit-jauh)" />
        <path d="M0 180 C 160 130, 300 150, 460 170 S 760 120, 1000 160 V260 H0Z" fill="url(#hero-bukit-dekat)" />
      </svg>
    </div>
  );
}

/** Deretan awan putih di tepi bawah: menutup potongan gambar siswa dan menyatu dengan section berikutnya. */
export function AwanDepan({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute drop-shadow-[0_-8px_14px_rgba(21,35,77,0.07)] ${className}`}>
      <Cloud className="bottom-[-40%] w-[16%] [animation-delay:-0s]" style={{ left: "-4%" }} />
      <Cloud className="bottom-[-40%] w-[16%] [animation-delay:-3s]" style={{ left: "10%" }} />
      <Cloud className="bottom-[-40%] w-[16%] [animation-delay:-6s]" style={{ left: "24%" }} />
      <Cloud className="bottom-[-40%] w-[16%] [animation-delay:-9s]" style={{ left: "38%" }} />
      <Cloud className="bottom-[-40%] w-[16%] [animation-delay:-12s]" style={{ left: "52%" }} />
      <Cloud className="bottom-[-40%] w-[16%] [animation-delay:-15s]" style={{ left: "66%" }} />
      <Cloud className="bottom-[-40%] w-[16%] [animation-delay:-18s]" style={{ left: "80%" }} />
      <Cloud className="bottom-[-40%] w-[16%] [animation-delay:-21s]" style={{ left: "92%" }} />
      <div className="absolute inset-x-0 bottom-0 h-[28%] bg-white" />
    </div>
  );
}
