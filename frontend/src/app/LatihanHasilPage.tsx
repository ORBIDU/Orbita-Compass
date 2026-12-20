import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CircleCheck, CircleSlash, CircleX, RotateCcw } from "lucide-react";
import { ROUTES } from "@/config/navigation";
import { EXAM_COPY } from "@/content/siapUjian";
import { HASIL } from "@/content/pengerjaan";
import { useAuth } from "@/context/AuthContext";
import { formatLongDate } from "@/lib/datetime";
import { useAsync } from "@/lib/useAsync";
import { ApiError } from "@/services/http";
import { getPracticeResult } from "@/services/soalService";
import PageLoader from "@/components/ui/PageLoader";
import { PanelError } from "@/components/ui/PanelState";
import ReviewList from "@/components/pengerjaan/ReviewList";
import { usePageTitle } from "@/lib/usePageTitle";
import DoodleLatar from "@/components/landing/DoodleLatar";
import MascotFigure from "@/components/mascot/MascotFigure";

/** Cincin akurasi besar di kartu hasil. */
function CincinAkurasi({ pct }: { pct: number }) {
  const r = 50;
  const k = 2 * Math.PI * r;
  return (
    <div className="relative grid h-32 w-32 shrink-0 place-items-center lg:h-36 lg:w-36">
      <svg viewBox="0 0 120 120" aria-hidden="true" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" strokeWidth="11" className="stroke-white/10" />
        <circle cx="60" cy="60" r={r} fill="none" strokeWidth="11" strokeLinecap="round" stroke="url(#hasil-cincin)" strokeDasharray={k} strokeDashoffset={k * (1 - pct / 100)} />
        <defs>
          <linearGradient id="hasil-cincin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF7000" />
            <stop offset="1" stopColor="#F1AD00" />
          </linearGradient>
        </defs>
      </svg>
      <span className="flex flex-col items-center leading-none">
        <span className="text-[32px] font-bold tabular-nums text-white lg:text-[36px]">{pct}%</span>
        <span className="mt-1 text-xs text-night-sub">{HASIL.accuracy}</span>
      </span>
    </div>
  );
}

/** Hasil + pembahasan latihan (/portal/latihan/:id/hasil), Action Plan maupun latihan bebas. */
export default function LatihanHasilPage() {
  const { id = "" } = useParams();
  const { user } = useAuth();
  const result = useAsync(() => getPracticeResult(user?.id ?? "", user?.profile?.grade ?? 12, id), [user?.id, id]);
  usePageTitle(result.data ? HASIL.latihanTitle(result.data.title) : null);

  if (result.loading && !result.data) return <PageLoader />;
  if (result.error || !result.data) {
    const message = result.error instanceof ApiError ? result.error.message : null;
    return (
      <div className="flex-1 overflow-y-auto bg-surface-soft px-4 py-8">
        <div className="mx-auto max-w-[560px]">
          {message ? <p className="rounded-card border border-rim-soft bg-white p-6 text-center text-sm text-prose">{message}</p> : <PanelError onRetry={result.reload} />}
        </div>
      </div>
    );
  }

  const r = result.data;
  const fromPlan = r.planDate !== null;
  const back = fromPlan ? { to: ROUTES.actionPlan, label: HASIL.backPlan } : { to: ROUTES.persiapanUjian(r.exam), label: HASIL.backSiap(EXAM_COPY[r.exam].title) };
  const percent = r.total ? Math.round((r.correct / r.total) * 100) : 0;

  return (
    <div className="flex-1 overflow-y-auto bg-surface-soft">
      <div className="relative isolate min-h-full">
      <DoodleLatar ubin={6} />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-4 pb-8 pt-4 sm:px-6 lg:gap-[22px] lg:px-10 lg:pb-12 lg:pt-7">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-bold leading-tight text-space-2 lg:text-[30px] lg:tracking-[-0.5px]">{HASIL.latihanTitle(r.title)}</h1>
            <p className="text-sm text-prose lg:text-[15px]">{HASIL.latihanDone(formatLongDate(new Date(r.finishedAt)))}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {!fromPlan && (
              <Link
                to={ROUTES.latihanBebas(r.exam, r.subject)}
                className="flex h-[46px] items-center gap-2 rounded-xl bg-orbit-1 px-4 text-sm font-semibold text-white hover:brightness-95"
              >
                <RotateCcw size={16} aria-hidden="true" />
                {HASIL.again}
              </Link>
            )}
            <Link to={back.to} className="flex h-[46px] items-center gap-2 rounded-xl border-[1.5px] border-rim bg-white px-4 text-sm font-semibold text-space-1 hover:bg-surface-soft">
              <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
              {back.label}
            </Link>
          </div>
        </div>

        <section
          aria-label={HASIL.accuracy}
          className="on-dark relative isolate grid grid-cols-[minmax(0,1fr)] gap-5 overflow-hidden rounded-card-lg bg-portal-hero-sm p-5 sm:p-7 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-8 lg:bg-portal-hero"
        >
          <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border-2 border-white/10" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-64 w-64 rounded-full bg-orbit-2/20 blur-3xl" />
          <div className="flex items-center gap-5">
            <CincinAkurasi pct={percent} />
            <svg viewBox="130 120 380 250" aria-hidden="true" className="h-20 w-28 overflow-visible drop-shadow-mascot motion-safe:animate-ob-float lg:hidden">
              <MascotFigure ring="solid" lookX={-2} />
            </svg>
          </div>
          <div className="flex items-center gap-4">
            <svg viewBox="130 120 380 250" aria-hidden="true" className="hidden h-24 w-32 shrink-0 overflow-visible drop-shadow-mascot motion-safe:animate-ob-float lg:block">
              <MascotFigure ring="solid" lookX={2} />
            </svg>
            <div className="flex flex-col gap-1.5">
              <h2 className="text-xl font-bold text-white lg:text-[22px]">{HASIL.pesan(percent).title}</h2>
              <p className="text-sm leading-relaxed text-night-sub">{HASIL.pesan(percent).body}</p>
            </div>
          </div>
          <ul className="grid grid-cols-3 gap-2.5">
            {[
              { label: HASIL.correct, value: HASIL.correctOf(r.correct, r.total), Icon: CircleCheck, tone: "text-emerald-300" },
              { label: HASIL.wrong, value: HASIL.wrongValue(Math.max(0, r.total - r.correct - r.unanswered)), Icon: CircleX, tone: "text-rose-300" },
              { label: HASIL.unanswered, value: HASIL.unansweredValue(r.unanswered), Icon: CircleSlash, tone: "text-sun-2" },
            ].map((s) => (
              <li key={s.label} className="flex min-w-0 flex-col gap-1.5 rounded-2xl bg-white/[0.08] p-3 ring-1 ring-white/10 sm:p-3.5 lg:p-4">
                <s.Icon size={20} aria-hidden="true" className={s.tone} />
                <span className="text-[15px] font-bold leading-tight tabular-nums text-night-light sm:text-lg lg:text-xl">{s.value}</span>
                <span className="text-[11px] leading-tight text-night-text lg:text-xs">{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <ReviewList items={r.items} withFlags={false} />
      </div>
      </div>
    </div>
  );
}
