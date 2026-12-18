import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Landmark, SearchX } from "lucide-react";
import type { ProdiGroup } from "@/types/kampus";
import { ROUTES } from "@/config/navigation";
import { PRODI_LIST as T } from "@/content/kampus";
import { getProdiGroups } from "@/services/kampusService";
import EmptyState from "@/components/ui/EmptyState";
import PageLoader from "@/components/ui/PageLoader";
import { segmentClass } from "./styles";

const JENJANG = ["S1", "D4", "D3"];
const PAGE = 24;

/**
 * "Cari lewat program studi": semua prodi PTN dikelompokkan per nama dan jenjang
 * (seperti Analitica), urut jumlah PTN terbanyak. Kata kunci ikut pencarian di hero.
 */
export default function ProdiGroupSection({ search }: { search: string }) {
  const [jenjang, setJenjang] = useState<string | null>(null);
  const [groups, setGroups] = useState<ProdiGroup[] | null>(null);
  const [limit, setLimit] = useState(PAGE);

  useEffect(() => {
    let active = true;
    getProdiGroups({ search, jenjang }).then((data) => {
      if (!active) return;
      setGroups(data);
      setLimit(PAGE);
    });
    return () => {
      active = false;
    };
  }, [search, jenjang]);

  return (
    <section aria-labelledby="prodi-list-title" className="flex flex-col gap-5">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-bold uppercase tracking-[1.2px] text-orbit-1">{T.kicker}</span>
          <h2 id="prodi-list-title" className="text-[26px] font-bold leading-tight tracking-[-0.4px] text-space-2 lg:text-[36px]">
            {T.title}
          </h2>
          <p className="max-w-[720px] text-base leading-[1.65] text-prose">{T.subtitle}</p>
        </div>
        <div role="group" aria-label={T.jenjangLabel} className="flex shrink-0 flex-wrap gap-2">
          {[null, ...JENJANG].map((j) => (
            <button key={j ?? "semua"} type="button" aria-pressed={jenjang === j} onClick={() => setJenjang(j)} className={segmentClass(jenjang === j)}>
              {j ?? T.allJenjang}
            </button>
          ))}
        </div>
      </header>

      {groups === null ? (
        <PageLoader label={T.loading} />
      ) : groups.length === 0 ? (
        <div className="rounded-card-lg bg-white">
          <EmptyState icon={SearchX} title={T.emptyTitle} description={T.emptyBody} />
        </div>
      ) : (
        <>
          <p aria-live="polite" className="text-sm text-prose">
            {T.count(groups.length)}
          </p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {groups.slice(0, limit).map((g) => (
              <li key={g.kunci} className="flex">
                <Link
                  to={ROUTES.prodiDayaTampung(g.kunci)}
                  className="group flex w-full items-center gap-3 rounded-2xl border border-rim bg-white p-4 transition hover:-translate-y-0.5 hover:border-orbit-2/50 hover:shadow-soft"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <span className="flex items-start gap-2">
                      <span className="line-clamp-2 font-semibold leading-snug text-space-2 group-hover:text-orbit-1">{g.nama}</span>
                      <span className="mt-0.5 shrink-0 rounded-md bg-cover-blue-bg px-1.5 py-0.5 text-[11px] font-bold text-cover-blue-ink">{g.jenjang}</span>
                    </span>
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-prose">
                      <span className="inline-flex items-center gap-1">
                        <Landmark size={14} aria-hidden="true" className="text-orbit-1" />
                        {T.kampus(g.jumlahKampus)}
                      </span>
                      <span>{T.kursi(g.totalKursi)}</span>
                    </span>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" className="shrink-0 text-prose-dim transition group-hover:translate-x-0.5 group-hover:text-orbit-1" />
                </Link>
              </li>
            ))}
          </ul>
          {limit < groups.length && (
            <button
              type="button"
              onClick={() => setLimit((n) => n + PAGE)}
              className="self-center rounded-full border border-rim bg-white px-6 py-2.5 text-sm font-semibold text-space-2 shadow-card hover:border-orbit-2/50"
            >
              {T.more}
            </button>
          )}
        </>
      )}
    </section>
  );
}
