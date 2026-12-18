import { angka } from "@/content/kampus";

/** Angka daya tampung dengan batang kecil yang panjangnya sebanding dengan nilai terbesar di tabel. */
export default function KursiBar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.max(4, Math.round((value / max) * 100)) : 0;
  return (
    <span className="flex min-w-[72px] flex-col items-end gap-1.5 sm:min-w-[120px]">
      <span className="text-[15px] font-bold tabular-nums text-space-2">{angka(value)}</span>
      <span aria-hidden="true" className="h-1.5 w-full overflow-hidden rounded-full bg-surface-soft">
        <span className="block h-full rounded-full bg-gradient-orbit-x" style={{ width: `${pct}%` }} />
      </span>
    </span>
  );
}
