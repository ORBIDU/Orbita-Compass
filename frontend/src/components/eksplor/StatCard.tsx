import type { LucideIcon } from "lucide-react";
import { useCountUp } from "@/lib/useCountUp";
import { angka } from "@/content/kampus";

interface StatCardProps {
  icon: LucideIcon;
  /** Angka (dihitung naik saat tampil), teks biasa, atau null selama memuat. */
  value: number | string | null;
  label: string;
  className?: string;
}

/** Kartu angka ringkas: ikon, angka besar, dan keterangan. */
export default function StatCard({ icon: Icon, value, label, className = "" }: StatCardProps) {
  const counted = useCountUp(typeof value === "number" ? value : null);
  const shown = typeof value === "number" ? angka(counted ?? 0) : value;
  return (
    <div className={`flex items-center gap-3 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-card backdrop-blur-sm sm:p-4 ${className}`}>
      <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-orbit text-white shadow-chip sm:h-11 sm:w-11">
        <Icon size={20} strokeWidth={2.2} />
      </span>
      <span className="flex min-w-0 flex-col">
        {shown === null ? (
          <span className="h-6 w-16 animate-pulse rounded-md bg-surface-soft" />
        ) : (
          <span className="text-lg font-bold leading-tight tabular-nums text-space-2 sm:text-[22px]">{shown}</span>
        )}
        <span className="text-xs leading-snug text-prose sm:text-[13px]">{label}</span>
      </span>
    </div>
  );
}
