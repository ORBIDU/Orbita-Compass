import { Link } from "react-router-dom";
import { LATIHAN, SUBJECT_DESC, SUBJECT_DESC_FALLBACK } from "@/content/siapUjian";
import type { ExamId, SubjectStat } from "@/types/practice";

interface SubjectCardProps {
  exam: ExamId;
  stat: SubjectStat;
  /** Subtes/mapel yang paling perlu dilatih: garis dan label oranye. */
  weak: boolean;
  /** Alamat untuk memulai latihan bebas subtes ini. */
  to: string;
}

/**
 * Kartu satu subtes/mapel: kode, nama, keterangan, akurasi latihan, dan tombol
 * "Mulai latihan". Dipakai di tab Latihan Siap SNBT/TKA/SKD dan di /latihan-soal.
 */
export default function SubjectCard({ exam, stat: s, weak, to }: SubjectCardProps) {
  const code = exam === "tka" ? (s.subject === s.name ? null : s.subject) : s.subject;
  return (
    <article className={`flex flex-col gap-3 rounded-[18px] border-[1.5px] bg-white p-4 lg:p-5 ${weak ? "border-tint-orange-line" : "border-rim-soft"}`}>
      <div className="flex items-start justify-between gap-2.5">
        <span className="flex min-w-0 flex-col gap-0.5">
          {code && <span className={`text-xs font-bold ${weak ? "text-tint-orange-fg" : "text-orbit-1"}`}>{code}</span>}
          <h3 className="text-base font-bold leading-snug text-space-2">{s.name}</h3>
        </span>
        {weak && <span className="shrink-0 rounded-full bg-tint-orange-bg px-2 py-0.5 text-[11px] font-bold text-tint-orange-fg">{LATIHAN.weakest}</span>}
      </div>
      <p className="text-[13px] leading-normal text-prose">{SUBJECT_DESC[s.subject] ?? SUBJECT_DESC_FALLBACK}</p>
      {s.accuracy !== null ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between gap-2 text-xs text-prose">
            <span className="tabular-nums">{LATIHAN.answered(s.answered)}</span>
            <span className={`font-bold tabular-nums ${weak ? "text-tint-orange-fg" : "text-space-2"}`}>{LATIHAN.accuracy(s.accuracy)}</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={s.accuracy}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${s.name}: ${LATIHAN.accuracy(s.accuracy)}`}
            className="h-1.5 rounded-full bg-surface-track"
          >
            <div className={`h-full rounded-full ${weak ? "bg-sun-1" : "bg-orbit-1"}`} style={{ width: `${s.accuracy}%` }} />
          </div>
        </div>
      ) : (
        <span className="text-xs text-prose-dim">{LATIHAN.noData}</span>
      )}
      <Link
        to={to}
        className="mt-auto flex h-10 items-center gap-1.5 self-start rounded-[10px] border-[1.5px] border-rim px-3.5 text-[13px] font-semibold text-orbit-1 hover:bg-surface-sky"
      >
        {LATIHAN.start}
        <span className="sr-only">: {s.name}</span>
      </Link>
    </article>
  );
}
