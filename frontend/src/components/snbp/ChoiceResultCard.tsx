import type { ReactNode } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { SNBP_CHOICES, SNBP_RESULT } from "@/content/siapSnbp";
import type { SnbpCategory, SnbpChoiceResult } from "@/types/snbp";

const CATEGORY_STYLE: Record<SnbpCategory, { chip: string; dot: string; bars: number; bar: string }> = {
  aman: { chip: "bg-tint-green-bg text-tint-green-fg", dot: "bg-tint-green-fg", bars: 3, bar: "bg-tint-green-fg" },
  waspada: { chip: "bg-tint-amber-soft text-tint-amber-fg", dot: "bg-sun-2", bars: 2, bar: "bg-sun-2" },
  berisiko: { chip: "bg-alert-bg text-alert-fg", dot: "bg-alert-fg", bars: 1, bar: "bg-alert-fg" },
};

/** Label kategori peluang (Aman / Waspada / Berisiko) berbentuk pil berwarna. */
export function CategoryChip({ category, className = "" }: { category: SnbpCategory; className?: string }) {
  const style = CATEGORY_STYLE[category];
  return (
    <span className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-bold ${style.chip} ${className}`}>
      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
      {SNBP_RESULT.category[category]}
    </span>
  );
}

/**
 * Kartu hasil rasionalisasi satu pilihan prodi: kategori, skala, dan faktor
 * naik/turun. Dipakai di langkah Hasil Siap SNBP (portal) dan contoh hasil di
 * landing Siap SNBP publik.
 */
export default function ChoiceResultCard({
  choice,
  index,
  heading: Heading = "h2",
  action,
}: {
  choice: SnbpChoiceResult;
  /** Urutan pilihan (0 = pilihan 1). */
  index: number;
  /** Tingkat judul prodi, mengikuti struktur halaman. */
  heading?: "h2" | "h3";
  /** Tombol di bawah kartu (mis. "Jadikan target prodi"). */
  action?: ReactNode;
}) {
  const style = CATEGORY_STYLE[choice.category];
  const SubHeading = Heading === "h2" ? "h3" : "h4";
  return (
    <article className="flex flex-col gap-4 rounded-card border border-rim-soft bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-xs font-semibold text-prose-dim">{SNBP_CHOICES.choice(index + 1)}</span>
          <Heading className="text-lg font-bold leading-snug text-space-2 sm:text-[19px]">{choice.majorName}</Heading>
          <span className="text-sm text-prose">{choice.universityName}</span>
        </div>
        <CategoryChip category={choice.category} />
      </div>
      <div aria-hidden="true" className="flex flex-col gap-1">
        <div className="grid grid-cols-3 gap-1">
          {[0, 1, 2].map((b) => (
            <span key={b} className={`h-2 rounded-full ${b < style.bars ? style.bar : "bg-surface-track"}`} />
          ))}
        </div>
        <div className="flex justify-between text-[11px] text-prose-dim">
          {SNBP_RESULT.scale.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <SubHeading className="text-[13px] font-bold text-space-1">{SNBP_RESULT.factorsTitle}</SubHeading>
        <ul className="flex flex-col gap-2">
          {choice.factors.map((f) => (
            <li key={f.text} className="flex items-start gap-2.5 text-sm leading-normal text-space-1">
              <span
                className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  f.direction === "up" ? "bg-tint-green-bg text-tint-green-fg" : "bg-tint-orange-bg text-tint-orange-fg"
                }`}
              >
                {f.direction === "up" ? (
                  <ArrowUp size={11} strokeWidth={3.4} aria-label={SNBP_RESULT.up} />
                ) : (
                  <ArrowDown size={11} strokeWidth={3.4} aria-label={SNBP_RESULT.down} />
                )}
              </span>
              {f.text}
            </li>
          ))}
        </ul>
      </div>
      {action}
    </article>
  );
}
