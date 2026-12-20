import { Search, X } from "lucide-react";
import { EKSPLOR_HERO } from "@/content/kampus";

interface EksplorSearchProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
}

/** Kolom cari di section daftar Eksplor Jurusan/Kampus, tepat di bawah judul section. */
export default function EksplorSearch({ value, onChange, label, placeholder }: EksplorSearchProps) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <Search size={20} aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-orbit-1" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-14 w-full rounded-2xl border border-line bg-white pl-12 pr-12 text-[15px] text-space-2 shadow-card placeholder:text-prose-dim focus:border-orbit-1 focus:outline-none sm:pl-14 sm:text-base [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={EKSPLOR_HERO.clearSearch}
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-prose-dim hover:bg-surface-soft hover:text-space-2"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </label>
  );
}
