import { Link } from "react-router-dom";
import { AlertTriangle, Check, Flag, Info, Lightbulb, Loader2, Sparkles } from "lucide-react";
import { ROUTES } from "@/config/navigation";
import { SNBP_CHECK, SNBP_RESULT, SNBP_REVIEW } from "@/content/siapSnbp";
import type { SnbpResult } from "@/types/snbp";
import ChoiceResultCard from "./ChoiceResultCard";
import SnbpKampusLogo from "./SnbpKampusLogo";

// ─── Kelengkapan data (samping input) ────────────────────────────────────────

export interface CheckRow {
  label: string;
  note: string;
  state: "done" | "optional" | "missing";
}

/** Satu pilihan kampus yang tampil di kartu "Pilihanmu" (sudah dipilih kampusnya, prodi boleh belum). */
export interface PilihanRingkas {
  kampusId: string;
  kampus: string;
  prodi: string | null;
}

/** Cincin progres kecil: berapa bagian yang sudah terisi. */
function CincinProgres({ done, total }: { done: number; total: number }) {
  const r = 26;
  const k = 2 * Math.PI * r;
  const pct = total ? done / total : 0;
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="h-16 w-16 shrink-0 -rotate-90">
      <circle cx="32" cy="32" r={r} fill="none" strokeWidth="7" className="stroke-white/15" />
      <circle cx="32" cy="32" r={r} fill="none" strokeWidth="7" strokeLinecap="round" stroke="url(#sn-cincin)" strokeDasharray={k} strokeDashoffset={k * (1 - pct)} className="transition-[stroke-dashoffset] duration-500" />
      <defs>
        <linearGradient id="sn-cincin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7000" />
          <stop offset="1" stopColor="#F1AD00" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CompletenessCard({
  rows,
  blocker,
  onNext,
  pilihan,
}: {
  rows: CheckRow[];
  /** Alasan tombol lanjut nonaktif. null = boleh lanjut. */
  blocker: string | null;
  onNext: () => void;
  /** Kampus yang sudah dipilih di bagian D. */
  pilihan: PilihanRingkas[];
}) {
  const done = rows.filter((r) => r.state === "done").length;
  return (
    <div className="flex flex-col gap-4 lg:sticky lg:top-4">
      <aside className="overflow-hidden rounded-card border border-rim-soft bg-white shadow-card">
        {/* Kepala navy: progres pengisian. */}
        <div className="relative isolate flex items-center gap-4 overflow-hidden bg-gradient-navy px-5 py-5 text-white sm:px-[22px]">
          <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 -z-10 h-32 w-32 rounded-full border-2 border-white/10" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 left-10 -z-10 h-28 w-28 rounded-full bg-orbit-2/25 blur-2xl" />
          <div className="relative grid place-items-center">
            <CincinProgres done={done} total={rows.length} />
            <span className="absolute text-sm font-bold tabular-nums">
              {done}/{rows.length}
            </span>
          </div>
          <div className="flex min-w-0 flex-col">
            <h2 className="text-base font-bold">{SNBP_CHECK.title}</h2>
            <span className="text-xs text-night-sub">{SNBP_CHECK.progress(done, rows.length)}</span>
            <span className={`mt-1.5 self-start rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${blocker ? "bg-white/10 text-sun-2" : "bg-tint-green-fg text-white"}`}>
              {blocker ? SNBP_CHECK.belum : SNBP_CHECK.siap}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-3.5 p-4 sm:p-[22px]">
          <ul className="flex flex-col gap-3">
            {rows.map((r) => (
              <li key={r.label} className="flex items-center gap-2.5 text-sm">
                <span
                  aria-hidden="true"
                  className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-[1.5px] ${
                    r.state === "done"
                      ? "border-tint-green-fg bg-tint-green-fg text-white"
                      : r.state === "missing"
                        ? "border-alert-rim/40 bg-alert-bg text-alert-fg"
                        : "border-rim-box bg-white text-prose-dim"
                  }`}
                >
                  {r.state === "done" ? <Check size={12} strokeWidth={3.2} /> : r.state === "missing" ? "!" : "·"}
                </span>
                <span className="flex-1 text-space-1">{r.label}</span>
                <span className="text-xs tabular-nums text-prose-dim">{r.note}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={onNext}
            disabled={blocker !== null}
            aria-describedby={blocker ? "sn-blocker" : undefined}
            className="mt-1.5 flex h-[50px] items-center justify-center gap-2 rounded-xl bg-gradient-orbit text-[15px] font-semibold text-white shadow-lift hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
          >
            {SNBP_CHECK.next}
          </button>
          {blocker && (
            <span id="sn-blocker" className="text-xs text-alert-fg">
              {blocker}
            </span>
          )}
        </div>
      </aside>

      {/* Pilihanmu: logo kampus yang sudah dipilih. */}
      <section aria-labelledby="sn-pilihanmu" className="rounded-card border border-rim-soft bg-white p-4 shadow-card sm:p-[22px]">
        <h2 id="sn-pilihanmu" className="text-base font-bold text-space-2">
          {SNBP_CHECK.pilihanTitle}
        </h2>
        {pilihan.length ? (
          <ul className="mt-3 flex flex-col gap-2.5">
            {pilihan.map((p, i) => (
              <li key={i} className="flex items-center gap-3 rounded-2xl bg-surface-soft p-2.5">
                <SnbpKampusLogo id={p.kampusId} nama={p.kampus} className="h-11 w-11" />
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-sm font-bold text-space-2">{p.prodi ?? SNBP_CHECK.prodiBelum}</span>
                  <span className="truncate text-xs text-prose">{p.kampus}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[13px] leading-relaxed text-prose">{SNBP_CHECK.pilihanKosong}</p>
        )}
      </section>

      {/* Tips singkat */}
      <section aria-labelledby="sn-tips" className="rounded-card border border-sun-2/40 bg-gradient-to-br from-sun-2/10 to-white p-4 sm:p-[22px]">
        <h2 id="sn-tips" className="flex items-center gap-2 text-base font-bold text-space-2">
          <Lightbulb size={18} aria-hidden="true" className="text-sun-1" />
          {SNBP_CHECK.tipsTitle}
        </h2>
        <ul className="mt-3 flex flex-col gap-2">
          {SNBP_CHECK.tips.map((t) => (
            <li key={t} className="flex gap-2 text-[13px] leading-relaxed text-space-1">
              <Sparkles size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-sun-1" />
              {t}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

// ─── Langkah 2: Review ───────────────────────────────────────────────────────

export function ReviewStep({
  rows,
  notes,
  busy,
  error,
  onEdit,
  onCalculate,
}: {
  rows: { label: string; value: string }[];
  notes: { tone: "warn" | "info"; text: string }[];
  busy: boolean;
  error: string | null;
  onEdit: () => void;
  onCalculate: () => void;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section aria-labelledby="sn-rev" className="overflow-hidden rounded-card border border-rim-soft bg-white">
        <h2 id="sn-rev" className="border-b border-rim-soft px-4 py-4 text-lg font-bold text-space-2 sm:px-6 sm:py-5">
          {SNBP_REVIEW.title}
        </h2>
        <dl>
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border-b border-rim-faint px-4 py-4 last:border-b-0 sm:grid-cols-[180px_minmax(0,1fr)_auto] sm:px-6">
              <dt className="text-sm font-semibold text-prose">{r.label}</dt>
              <dd className="col-span-2 row-start-2 text-sm leading-relaxed text-space-2 sm:col-span-1 sm:col-start-2 sm:row-start-1">{r.value}</dd>
              <dd className="col-start-2 row-start-1 sm:col-start-3">
                <button type="button" onClick={onEdit} className="min-h-9 px-1 text-[13px] font-semibold text-orbit-1 hover:underline">
                  {SNBP_REVIEW.edit}
                  <span className="sr-only"> {r.label}</span>
                </button>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <aside className="flex flex-col gap-3 rounded-card border border-rim-soft bg-white p-4 sm:p-[22px]">
        <h2 className="text-base font-bold text-space-2">{SNBP_REVIEW.asideTitle}</h2>
        {notes.map((n) => (
          <div
            key={n.text}
            className={`flex gap-2.5 rounded-xl p-3 text-[13px] leading-normal ${n.tone === "warn" ? "bg-surface-peach text-tint-orange-ink" : "bg-surface-soft text-space-1"}`}
          >
            {n.tone === "warn" ? (
              <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-tint-orange-fg" />
            ) : (
              <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-prose" />
            )}
            {n.text}
          </div>
        ))}
        {error && (
          <p role="alert" className="rounded-xl bg-alert-bg px-3 py-2.5 text-[13px] text-alert-fg">
            {error}
          </p>
        )}
        <button
          type="button"
          onClick={onCalculate}
          disabled={busy}
          aria-busy={busy}
          className="mt-1 flex h-[50px] items-center justify-center gap-2 rounded-xl bg-gradient-sun-x text-[15px] font-semibold text-space-2 hover:brightness-105 disabled:cursor-wait disabled:opacity-80"
        >
          {busy ? <Loader2 size={16} aria-hidden="true" className="motion-safe:animate-spin" /> : <Sparkles size={16} aria-hidden="true" />}
          {busy ? SNBP_REVIEW.calculating : SNBP_REVIEW.calculate}
        </button>
        <button
          type="button"
          onClick={onEdit}
          disabled={busy}
          className="h-11 rounded-xl border-[1.5px] border-rim bg-white text-sm font-semibold text-space-1 hover:bg-surface-soft disabled:opacity-50"
        >
          {SNBP_REVIEW.back}
        </button>
      </aside>
    </div>
  );
}

// ─── Langkah 3: Hasil ────────────────────────────────────────────────────────

export function ResultStep({
  result,
  targetMajorId,
  savingMajorId,
  targetError,
  onSetTarget,
  onRecalc,
  computedAt,
}: {
  result: SnbpResult;
  targetMajorId: string | null;
  savingMajorId: string | null;
  targetError: string | null;
  onSetTarget: (choice: { universityId: string; majorId: string }) => void;
  onRecalc: () => void;
  computedAt: string;
}) {
  return (
    <div className="flex flex-col gap-4 lg:gap-5">
      <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {result.choices.map((c, i) => {
          const isTarget = c.majorId === targetMajorId;
          return (
            <ChoiceResultCard
              key={c.majorId}
              choice={c}
              index={i}
              action={
                <button
                  type="button"
                  aria-pressed={isTarget}
                  disabled={savingMajorId !== null}
                  aria-busy={savingMajorId === c.majorId}
                  onClick={() => !isTarget && onSetTarget({ universityId: c.universityId, majorId: c.majorId })}
                  className={`mt-auto flex h-[42px] items-center gap-2 self-start rounded-xl border-[1.5px] px-4 text-[13px] font-semibold disabled:cursor-wait disabled:opacity-70 ${
                    isTarget ? "border-orbit-1 bg-orbit-1 text-white" : "border-rim bg-white text-orbit-1 hover:bg-surface-sky"
                  }`}
                >
                  <Flag size={16} aria-hidden="true" />
                  {isTarget ? SNBP_RESULT.isTarget : SNBP_RESULT.target}
                </button>
              }
            />
          );
        })}
      </div>
      {targetError && (
        <p role="alert" className="text-[13px] text-alert-fg">
          {targetError}
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:gap-5">
        <section className="flex flex-col gap-3 rounded-card border border-rim-soft bg-white p-4 sm:p-6">
          <h2 className="text-[17px] font-bold text-space-2">{SNBP_RESULT.strategyTitle}</h2>
          <p className="text-sm leading-relaxed text-space-1">{result.strategy}</p>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-normal text-prose">
            {result.suggestions.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="mt-1.5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <Link
              to={ROUTES.actionPlan}
              className="flex h-11 items-center justify-center rounded-xl bg-orbit-1 px-4 text-sm font-semibold text-white hover:brightness-95"
            >
              {SNBP_RESULT.planCta}
            </Link>
            <button
              type="button"
              onClick={onRecalc}
              className="h-11 rounded-xl border-[1.5px] border-rim bg-white px-4 text-sm font-semibold text-space-1 hover:bg-surface-soft"
            >
              {SNBP_RESULT.recalc}
            </button>
          </div>
          <span className="text-xs text-prose-dim">
            {SNBP_RESULT.computedAt(computedAt)} · {SNBP_RESULT.temporary}
          </span>
        </section>
        <section className="flex gap-3 rounded-card bg-surface-blue p-4 text-[13px] leading-relaxed text-space-1 sm:p-5">
          <Info size={20} aria-hidden="true" className="mt-px shrink-0 text-orbit-1" />
          <p>
            <strong>{SNBP_RESULT.disclaimerStrong}</strong> {SNBP_RESULT.disclaimer}
          </p>
        </section>
      </div>
    </div>
  );
}
