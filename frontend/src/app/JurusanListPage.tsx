import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Landmark, SearchX } from "lucide-react";
import type { BidangKey, JurusanSummary } from "@/types/jurusan";
import type { KampusStats } from "@/types/kampus";
import { BIDANG } from "@/config/bidang";
import { JURUSAN_LIST } from "@/content/jurusan";
import { BIDANG_PICKER, EKSPLOR_HERO, JURUSAN_REACH, angka } from "@/content/kampus";
import { JURUSAN_SECTION } from "@/content/landing";
import { countByBidang, getJurusanList } from "@/services/jurusanService";
import { getJurusanReach, getKampusStats, type JurusanReach } from "@/services/kampusService";
import EksplorHero from "@/components/eksplor/EksplorHero";
import EksplorSearch from "@/components/eksplor/EksplorSearch";
import BidangPicker from "@/components/eksplor/BidangPicker";
import ProdiGroupSection from "@/components/eksplor/ProdiGroupSection";
import JurusanCard from "@/components/jurusan/JurusanCard";
import { useJurusanFit } from "@/components/jurusan/useJurusanFit";
import { CONTAINER, JudulAksen } from "@/components/landing/primitives";
import EmptyState from "@/components/ui/EmptyState";
import PageLoader from "@/components/ui/PageLoader";
import { usePageTitle } from "@/lib/usePageTitle";
import DoodleLatar from "@/components/landing/DoodleLatar";

const SEARCH_DEBOUNCE_MS = 200;

const isBidang = (value: string | null): value is BidangKey => value !== null && value in BIDANG;

/** Baris kecil di kartu jurusan: berapa PTN yang membukanya dan jumlah kursinya. */
function ReachMeta({ reach }: { reach: JurusanReach | undefined }) {
  if (!reach) return <span className="text-prose-dim">{JURUSAN_REACH.none}</span>;
  return (
    <span className="flex items-center justify-between gap-2">
      <span className="inline-flex items-center gap-1.5 text-space-2">
        <Landmark size={15} aria-hidden="true" className="text-orbit-1" />
        {JURUSAN_REACH.label(reach.kampus)}
      </span>
      <span className="text-prose-dim">{angka(reach.kursi)} kursi</span>
    </span>
  );
}

/**
 * /jurusan: hero Eksplor (tab Lewat Jurusan/Lewat Kampus), pilihan bidang, katalog
 * jurusan dengan jumlah PTN yang membukanya, lalu "Cari lewat program studi" berisi
 * daya tampung SNBP 2026 semua prodi PTN. Kata kunci dan bidang disimpan di URL
 * (?q=&bidang=) supaya bisa dibagikan.
 */
/** Bidang yang terpilih saat Eksplor Jurusan pertama dibuka. */
const BIDANG_AWAL: BidangKey = "teknologi";

export default function JurusanListPage() {
  usePageTitle(JURUSAN_LIST.title);
  const [params, setParams] = useSearchParams();
  // Tanpa ?bidang= di URL, yang terpilih Teknologi & Informatika. "semua" = tanpa filter bidang.
  const bidangParam = params.get("bidang");
  const bidang: BidangKey | null = isBidang(bidangParam) ? (bidangParam as BidangKey) : bidangParam === "semua" ? null : BIDANG_AWAL;
  const [search, setSearch] = useState(params.get("q") ?? "");
  const [items, setItems] = useState<JurusanSummary[] | null>(null);
  const [stats, setStats] = useState<KampusStats | null>(null);
  const [reach, setReach] = useState<Record<string, JurusanReach>>({});
  const counts = useMemo(() => countByBidang(), []);
  const fit = useJurusanFit();

  useEffect(() => {
    let active = true;
    Promise.all([getKampusStats(), getJurusanReach()]).then(([s, r]) => {
      if (!active) return;
      setStats(s);
      setReach(r);
    });
    return () => {
      active = false;
    };
  }, []);

  // Simpan kata kunci ke URL setelah berhenti mengetik sebentar.
  useEffect(() => {
    const t = window.setTimeout(() => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (search.trim()) next.set("q", search.trim());
          else next.delete("q");
          return next;
        },
        { replace: true },
      );
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(t);
  }, [search, setParams]);

  const query = params.get("q") ?? "";
  useEffect(() => {
    let active = true;
    getJurusanList({ search: query, bidang }).then((data) => active && setItems(data));
    return () => {
      active = false;
    };
  }, [query, bidang]);

  function pickBidang(key: BidangKey | null) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("bidang", key ?? "semua");
        return next;
      },
      { replace: true },
    );
  }

  function resetAll() {
    setSearch("");
    setParams({ bidang: "semua" }, { replace: true });
  }

  return (
    <div className="relative isolate bg-surface-soft">
      <DoodleLatar ubin={10} />
      <EksplorHero mode="jurusan" stats={stats} />

      <div className={`${CONTAINER} flex flex-col gap-14 py-10 lg:gap-20 lg:py-16`}>
        <section aria-labelledby="katalog-title" className="flex flex-col gap-6">
          <header className="mx-auto flex flex-col items-center gap-2 text-center">
            <JudulAksen id="katalog-title" lead={BIDANG_PICKER.titleLead} accent={BIDANG_PICKER.titleAccent} />
            <p className="max-w-[640px] text-base leading-[1.65] text-prose lg:max-w-none lg:whitespace-nowrap lg:text-base">{JURUSAN_LIST.listBody}</p>
          </header>

          <EksplorSearch value={search} onChange={setSearch} label={EKSPLOR_HERO.jurusan.searchLabel} placeholder={EKSPLOR_HERO.jurusan.searchPlaceholder} />

          <BidangPicker value={bidang} onChange={pickBidang} counts={counts} />

          {items === null ? (
            <PageLoader label={JURUSAN_LIST.loading} />
          ) : items.length === 0 ? (
            <div className="rounded-card-lg bg-white">
              <EmptyState
                icon={SearchX}
                title={JURUSAN_LIST.emptyTitle}
                description={JURUSAN_LIST.emptyBody}
                action={
                  <button type="button" onClick={resetAll} className="rounded-xl bg-orbit-1 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orbit-1/90">
                    {JURUSAN_LIST.resetFilter}
                  </button>
                }
              />
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <p aria-live="polite" className="text-sm text-prose">
                {JURUSAN_LIST.resultCount(items.length)}
                {Object.keys(fit).length > 0 && <span className="text-prose-dim"> · {JURUSAN_LIST.fitHint}</span>}
              </p>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
                {items.map((j) => (
                  <li key={j.slug} className="flex">
                    <JurusanCard
                      jurusan={j}
                      photoPlaceholder={JURUSAN_SECTION.photoPlaceholder}
                      fit={fit[j.slug]}
                      className="w-full"
                      meta={stats ? <ReachMeta reach={reach[j.slug]} /> : undefined}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <ProdiGroupSection search={query} />
      </div>
    </div>
  );
}
