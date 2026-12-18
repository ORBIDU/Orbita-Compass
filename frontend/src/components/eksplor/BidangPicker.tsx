import { LayoutGrid } from "lucide-react";
import type { BidangKey } from "@/types/jurusan";
import { BIDANG, BIDANG_KEYS, COVER_CLASSES } from "@/config/bidang";
import { BIDANG_PICKER as T } from "@/content/kampus";

interface BidangPickerProps {
  value: BidangKey | null;
  onChange: (value: BidangKey | null) => void;
  counts: Partial<Record<BidangKey, number>>;
  total: number;
}

/**
 * Pilihan bidang berbentuk kartu ikon (pengganti chip filter). HP: satu baris
 * yang bisa digeser. Desktop: kisi 6 kolom.
 */
export default function BidangPicker({ value, onChange, counts, total }: BidangPickerProps) {
  const items: { key: BidangKey | null; label: string; count: number }[] = [
    { key: null, label: T.all, count: total },
    ...BIDANG_KEYS.filter((k) => counts[k]).map((k) => ({ key: k, label: BIDANG[k].label, count: counts[k]! })),
  ];

  return (
    <div
      role="group"
      aria-label={T.label}
      className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
    >
      {items.map(({ key, label, count }) => {
        const active = value === key;
        const Icon = key ? BIDANG[key].icon : LayoutGrid;
        const theme = key ? COVER_CLASSES[BIDANG[key].theme] : COVER_CLASSES.blue;
        return (
          <button
            key={key ?? "semua"}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(active && key ? null : key)}
            className={`group flex w-[136px] shrink-0 snap-start flex-col items-start gap-3 rounded-2xl border p-3.5 text-left transition duration-200 hover:-translate-y-0.5 lg:w-auto lg:p-4 ${
              active ? "border-transparent bg-gradient-orbit text-white shadow-lift" : "border-rim bg-white text-space-2 shadow-card hover:border-orbit-2/50"
            }`}
          >
            <span
              aria-hidden="true"
              className={`grid h-10 w-10 place-items-center rounded-xl transition group-hover:scale-105 ${active ? "bg-white/20 text-white" : `${theme.bg} ${theme.ink}`}`}
            >
              <Icon size={20} strokeWidth={2.1} />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[13px] font-bold leading-tight lg:text-sm">{label}</span>
              <span className={`text-xs ${active ? "text-white/80" : "text-prose-dim"}`}>{T.count(count)}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
