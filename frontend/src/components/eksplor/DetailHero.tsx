import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, type LucideIcon } from "lucide-react";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import { Meteors } from "@/components/landing/motion/Sky";
import HeroArt from "./HeroArt";
import SkyLife from "./SkyLife";
import StatCard from "./StatCard";

interface DetailHeroProps {
  back: { label: string; to: string };
  avatar?: ReactNode;
  badges?: string[];
  title: string;
  summary?: string;
  actions?: ReactNode;
  stats: { icon: LucideIcon; value: number | string | null; label: string }[];
}

/**
 * Kepala halaman detail Eksplor (kampus dan program studi): langit malam yang sama
 * dengan hero Eksplor, tapi bulan di kanan dan tanpa maskot/anak, supaya teks rata
 * kiri tetap lega. Judul, ringkasan, lalu kartu angka yang menumpang di tepi bawah.
 */
export default function DetailHero({ back, avatar, badges = [], title, summary, actions, stats }: DetailHeroProps) {
  const ref = usePauseOffscreen<HTMLElement>();
  return (
    <>
      <section ref={ref} className="relative overflow-hidden bg-eksplor-malam">
        <SkyLife />
        <Meteors meteors={[{ left: 55, top: -8, duration: 12, delay: -3, length: 180 }]} angle={-50} />
        <HeroArt malam bulan="kanan" className="bottom-0 left-1/2 w-[230%] -translate-x-[58%] sm:w-[150%] sm:-translate-x-1/2 lg:w-full" />
        {/* Kabut navy di sisi teks supaya tulisan putih tetap terbaca di atas pohon. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-space-2/40 via-space-2/10 to-transparent lg:bg-gradient-to-r lg:from-space-2/50 lg:via-space-2/15" />
        <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-5 px-5 pb-[130px] pt-6 sm:px-8 sm:pb-[150px] lg:px-12 lg:pb-[170px] lg:pt-8">
          <Link to={back.to} className="inline-flex items-center gap-1.5 self-start rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20">
            <ArrowLeft size={16} aria-hidden="true" />
            {back.label}
          </Link>
          <div className="flex flex-col gap-4 motion-safe:animate-ob-muncul sm:flex-row sm:items-start sm:gap-5">
            {avatar}
            <div className="flex min-w-0 flex-col gap-3">
              {badges.length > 0 && (
                <ul className="flex flex-wrap gap-1.5">
                  {badges.map((b) => (
                    <li key={b} className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              <h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.6px] text-white [text-shadow:0_2px_12px_rgba(16,26,51,0.35)] sm:text-[36px] lg:text-[44px]">{title}</h1>
              {summary && <p className="max-w-[760px] text-[15px] leading-relaxed text-white [text-shadow:0_1px_8px_rgba(16,26,51,0.5)] sm:text-base lg:text-lg">{summary}</p>}
              {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
            </div>
          </div>
        </div>
      </section>
      <div className="relative z-10 mx-auto -mt-[88px] grid w-full max-w-[1280px] grid-cols-1 gap-3 px-5 min-[400px]:grid-cols-3 sm:-mt-24 sm:px-8 lg:-mt-28 lg:gap-4 lg:px-12">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} className="shadow-lift" />
        ))}
      </div>
    </>
  );
}
