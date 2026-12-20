import type { BidangKey } from "@/types/jurusan";
import { BIDANG, BIDANG_KEYS, COVER_CLASSES } from "@/config/bidang";
import { BIDANG_PICKER as T } from "@/content/kampus";
import ScrollRow from "@/components/eksplor/ScrollRow";

interface BidangPickerProps {
  value: BidangKey | null;
  onChange: (value: BidangKey | null) => void;
  counts: Partial<Record<BidangKey, number>>;
}

/**
 * Pilihan bidang berbentuk kartu ikon dalam satu baris. HP/tablet: digeser dengan
 * jari. Laptop: tombol panah kiri/kanan (dari ScrollRow). Belum memilih = semua
 * jurusan tampil; mengetuk kartu yang aktif membatalkan pilihan.
 */
export default function BidangPicker({ value, onChange, counts }: BidangPickerProps) {
  const items = BIDANG_KEYS.filter((k) => counts[k]).map((k) => ({ key: k, label: BIDANG[k].label, count: counts[k]! }));

  return (
    <ScrollRow
      label={T.label}
      className="-mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto scroll-smooth px-5 py-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 xl:mx-0 xl:scroll-px-0 xl:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {items.map(({ key, label, count }) => {
        const active = value === key;
        const Icon = BIDANG[key].icon;
        const theme = COVER_CLASSES[BIDANG[key].theme];
        return (
          <button
            key={key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(active ? null : key)}
            className={`group flex w-[150px] shrink-0 snap-start flex-col items-start gap-3 rounded-2xl border p-3.5 text-left transition duration-200 hover:-translate-y-0.5 lg:w-[176px] lg:p-4 ${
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
    </ScrollRow>
  );
}
