import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BarChart3, Check, Circle, School } from "lucide-react";
import { ROUTES } from "@/config/navigation";
import { PUBLIC_CHECKLIST, PUBLIC_HERO, PUBLIC_RESULT, PUBLIC_SCHOOL_CARD } from "@/content/dashboardPublik";
import type { MeUser } from "@/types/backend";
import type { SnbpDraft } from "@/types/snbp";
import { formatDate } from "@/lib/datetime";
import { semesterRange } from "@/lib/rapor";
import { summarizeRapor, type RaporSummary } from "@/lib/snbp";
import { useAsync } from "@/lib/useAsync";
import { toDisplayUser } from "@/lib/user";
import { listAchievements } from "@/services/achievementService";
import { getSelectionTimeline } from "@/services/dashboardService";
import { getRapor } from "@/services/raporService";
import { getSnbpDraft } from "@/services/snbpService";
import { CategoryChip } from "@/components/snbp/ChoiceResultCard";
import DashboardHero from "./DashboardHero";
import TimelineCard from "./TimelineCard";
import DoodleLatar from "@/components/landing/DoodleLatar";
import { CardButton, CardError, CardLink, CardSkeleton, DashCard, EmptyPanel } from "./DashCard";

type Next = NonNullable<Parameters<typeof DashboardHero>[0]["next"]>;

/** Satu langkah berikutnya, dipilih dari data yang benar-benar ada. */
function nextStep(rapor: RaporSummary, draft: SnbpDraft | null): Next {
  const to = ROUTES.persiapanSnbp;
  const pick = ({ body, cta }: { body: string; cta: string }): Next => ({ body, cta: { to, label: cta } });
  if (rapor.available.length === 0) return pick(PUBLIC_HERO.needRapor);
  if (!draft?.choices.some(Boolean)) return pick(PUBLIC_HERO.needChoice);
  if (!draft.result) return pick(PUBLIC_HERO.needResult);
  if (rapor.missing.length) return pick(PUBLIC_HERO.needSemesters(semesterRange(rapor.missing)));
  return pick(PUBLIC_HERO.done);
}

function CheckRow({ label, value, state }: { label: string; value: string; state: "done" | "todo" | "optional" }) {
  const done = state === "done";
  return (
    <li className="flex min-h-[52px] items-center gap-3 rounded-[14px] bg-surface-soft px-3.5 py-2.5">
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
          done ? "bg-tint-green-bg text-tint-green-fg" : state === "todo" ? "bg-alert-bg text-alert-fg" : "bg-white text-prose-dim ring-1 ring-rim-soft"
        }`}
      >
        {done ? <Check size={15} strokeWidth={3} aria-hidden="true" /> : <Circle size={10} strokeWidth={3} aria-hidden="true" />}
      </span>
      <span className="flex-1 text-sm font-semibold text-space-2">{label}</span>
      <span className="text-right text-[13px] text-prose">{value}</span>
      <span className="sr-only">
        {done ? PUBLIC_CHECKLIST.done : state === "todo" ? PUBLIC_CHECKLIST.todo : PUBLIC_CHECKLIST.optional}
      </span>
    </li>
  );
}

/**
 * Dashboard ringan akun publik Siap SNBP (SPEK bagian 12): langkah berikutnya,
 * kelengkapan isian, hasil rasionalisasi terakhir, dan linimasa seleksi.
 * Semua dari data asli; yang kosong tampil kosong.
 */
export default function PublicDashboard({ user }: { user: MeUser }) {
  const [now] = useState(() => new Date());
  const grade = user.profile?.grade ?? 12;
  const rapor = useAsync(() => getRapor(grade, now), [user.id, grade]);
  const achievements = useAsync(listAchievements, [user.id]);
  const draft = useAsync(() => getSnbpDraft(user.id), [user.id]);
  const timeline = useAsync(() => getSelectionTimeline(now), []);
  const display = toDisplayUser(user);

  const summary = useMemo(() => summarizeRapor(rapor.data ?? null), [rapor.data]);
  const sources = [rapor, achievements, draft];
  const loading = sources.some((s) => s.loading && s.data === undefined);
  const failed = sources.some((s) => s.error);
  const retry = () => sources.filter((s) => s.error).forEach((s) => s.reload());

  const saved = draft.data ?? null;
  const choiceCount = saved?.choices.filter(Boolean).length ?? 0;
  const achievementCount = achievements.data?.length ?? 0;
  const result = saved?.result ?? null;

  return (
    <div className="flex-1 overflow-y-auto bg-surface-soft">
      {/* Pembungkus setinggi isi supaya latar doodle ikut sepanjang halaman yang digulir. */}
      <div className="relative isolate min-h-full">
      <DoodleLatar ubin={6} />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-4 pb-8 pt-4 sm:px-6 lg:gap-6 lg:px-10 lg:pb-12 lg:pt-8">
        <DashboardHero
          now={now}
          nickname={display.nickname}
          kelas={display.kelas}
          status="sudah_asesmen"
          plan={undefined}
          next={loading || failed ? { body: "", cta: null } : { ...nextStep(summary, saved), chips: [display.kelas] }}
        />

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
          <DashCard id="pd-check" title={PUBLIC_CHECKLIST.title} aside={<CardLink to={ROUTES.persiapanSnbp}>{PUBLIC_CHECKLIST.link}</CardLink>}>
            {failed ? (
              <CardError onRetry={retry} />
            ) : loading ? (
              <CardSkeleton lines={2} />
            ) : (
              <ul className="flex flex-col gap-2">
                <CheckRow
                  label={PUBLIC_CHECKLIST.rapor}
                  value={summary.available.length ? PUBLIC_CHECKLIST.raporValue(summary.available.length) : PUBLIC_CHECKLIST.raporEmpty}
                  state={summary.missing.length === 0 ? "done" : "todo"}
                />
                <CheckRow
                  label={PUBLIC_CHECKLIST.prestasi}
                  value={achievementCount ? PUBLIC_CHECKLIST.prestasiValue(achievementCount) : PUBLIC_CHECKLIST.prestasiEmpty}
                  state={achievementCount ? "done" : "optional"}
                />
                <CheckRow
                  label={PUBLIC_CHECKLIST.choices}
                  value={choiceCount ? PUBLIC_CHECKLIST.choicesValue(choiceCount) : PUBLIC_CHECKLIST.choicesEmpty}
                  state={choiceCount ? "done" : "todo"}
                />
              </ul>
            )}
          </DashCard>

          <DashCard
            id="pd-result"
            title={PUBLIC_RESULT.title}
            aside={result ? <CardLink to={ROUTES.persiapanSnbp}>{PUBLIC_RESULT.link}</CardLink> : undefined}
          >
            {failed ? (
              <CardError onRetry={retry} />
            ) : loading ? (
              <CardSkeleton lines={2} />
            ) : result ? (
              <div className="flex flex-col gap-2.5">
                <span className="text-[13px] text-prose">{PUBLIC_RESULT.computedAt(formatDate(result.computedAt))}</span>
                <ul className="flex flex-col gap-2">
                  {result.choices.map((c, i) => (
                    <li key={`${c.universityId}-${c.majorId}`} className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[14px] border border-rim-soft p-3.5">
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-xs font-semibold text-prose-dim">{PUBLIC_RESULT.choice(i + 1)}</span>
                        <span className="text-[15px] font-bold leading-snug text-space-2">{c.majorName}</span>
                        <span className="text-[13px] text-prose">{c.universityName}</span>
                      </div>
                      <CategoryChip category={c.category} />
                    </li>
                  ))}
                </ul>
                <span className="text-xs text-prose-dim">{PUBLIC_RESULT.disclaimer}</span>
              </div>
            ) : (
              <EmptyPanel
                icon={BarChart3}
                title={PUBLIC_RESULT.emptyTitle}
                body={PUBLIC_RESULT.emptyBody}
                action={<CardButton to={ROUTES.persiapanSnbp}>{PUBLIC_RESULT.emptyCta}</CardButton>}
              />
            )}
          </DashCard>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-6">
          <TimelineCard state={timeline} />
          <section aria-labelledby="pd-school" className="flex flex-col gap-3 self-start rounded-card border border-rim-soft bg-white p-5 lg:p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-tint-blue-bg text-orbit-1">
              <School size={22} aria-hidden="true" />
            </span>
            <h2 id="pd-school" className="text-[17px] font-bold text-space-2">
              {PUBLIC_SCHOOL_CARD.title}
            </h2>
            <p className="text-sm leading-relaxed text-prose">{PUBLIC_SCHOOL_CARD.body}</p>
            <Link to={ROUTES.untukSekolah} className="flex min-h-10 items-center gap-1.5 self-start text-sm font-semibold text-orbit-1 hover:underline">
              {PUBLIC_SCHOOL_CARD.cta}
            </Link>
          </section>
        </div>
      </div>
      </div>
    </div>
  );
}
