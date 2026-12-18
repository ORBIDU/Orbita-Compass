import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BookOpen, Building2, Globe2, Info, Landmark, LayoutGrid, MapPin, Moon, SearchX, Shield, Trophy, Users, Wrench, type LucideIcon } from "lucide-react";
import type { JenisKampus, Kampus, KampusStats } from "@/types/kampus";
import { ROUTES } from "@/config/navigation";
import { EKSPLOR_HERO, KAMPUS_LIST as T } from "@/content/kampus";
import { logoKampus } from "@/lib/kampusLogoSemua";
import { JENIS_KAMPUS, getContohKampus, getKampusList, getKampusStats, getLokasiList, lokasiKampus } from "@/services/kampusService";
import EksplorHero from "@/components/eksplor/EksplorHero";
import EksplorSearch from "@/components/eksplor/EksplorSearch";
import KampusAvatar from "@/components/eksplor/KampusAvatar";
import ScrollRow from "@/components/eksplor/ScrollRow";
import { segmentClass, selectClass } from "@/components/eksplor/styles";
import { CONTAINER } from "@/components/landing/primitives";
import EmptyState from "@/components/ui/EmptyState";
import PageLoader from "@/components/ui/PageLoader";
import { usePageTitle } from "@/lib/usePageTitle";

const SEARCH_DEBOUNCE_MS = 200;

const isJenis = (value: string | null): value is JenisKampus => JENIS_KAMPUS.includes(value as JenisKampus);

const IKON_JENIS: Record<JenisKampus | "semua", LucideIcon> = {
  semua: LayoutGrid,
  "PTN Akademik": Landmark,
  "PTN Vokasi": Wrench,
  PTKIN: Moon,
  PTS: Building2,
  Kedinasan: Shield,
  "Luar Negeri": Globe2,
};

/** Kartu pilihan jenis kampus: ikon, nama, keterangan, jumlah, dan tumpukan logo contoh. */
function JenisTile({ jenis, count, contoh, active, onClick }: { jenis: JenisKampus | null; count: number; contoh: Kampus[]; active: boolean; onClick: () => void }) {
  const Icon = IKON_JENIS[jenis ?? "semua"];
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`group relative flex w-[210px] shrink-0 snap-start flex-col items-start gap-3 overflow-hidden rounded-[20px] border p-4 text-left transition hover:-translate-y-0.5 xl:w-auto ${
        active ? "border-transparent bg-gradient-orbit text-white shadow-lift" : "border-rim bg-white text-space-2 shadow-card hover:border-orbit-2/50"
      }`}
    >
      {/* Lingkaran orbit tipis sebagai hiasan pojok. */}
      <span aria-hidden="true" className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full border-2 ${active ? "border-white/25" : "border-orbit-2/15"}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute -right-3 -top-3 h-12 w-12 rounded-full border ${active ? "border-white/20" : "border-orbit-2/10"}`} />
      <span className="flex w-full items-center justify-between gap-2">
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${active ? "bg-white/20 text-white" : "bg-cover-blue-bg text-orbit-1"}`}>
          <Icon size={20} aria-hidden="true" />
        </span>
        <span className="text-[22px] font-bold tabular-nums leading-none">{count}</span>
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-[15px] font-bold leading-tight">{jenis ?? T.allJenis}</span>
        <span className={`text-xs leading-snug ${active ? "text-white/85" : "text-prose-dim"}`}>{jenis ? T.jenisHint[jenis] : T.allHint}</span>
      </span>
      {contoh.length > 0 && (
        <span aria-hidden="true" className="mt-auto flex -space-x-2">
          {contoh.map((k) => (
            <KampusAvatar key={k.id} kampus={k} className="h-8 w-8 rounded-full !p-1 text-[9px] ring-2 ring-white" />
          ))}
        </span>
      )}
    </button>
  );
}

function KampusCard({ kampus }: { kampus: Kampus }) {
  return (
    <Link
      to={ROUTES.kampusDetail(kampus.slug)}
      className="group flex w-full flex-col gap-4 rounded-[18px] border border-rim bg-white p-4 transition hover:-translate-y-0.5 hover:border-orbit-2/50 hover:shadow-soft lg:p-5"
    >
      <div className="flex items-start gap-3">
        <KampusAvatar kampus={kampus} />
        <div className="flex min-w-0 flex-col gap-1">
          <span className="line-clamp-2 font-semibold leading-snug text-space-2 group-hover:text-orbit-1">{kampus.nama}</span>
          <span className="inline-flex items-center gap-1 text-[13px] text-prose">
            <MapPin size={13} aria-hidden="true" />
            {kampus.kota ? `${kampus.kota}, ${lokasiKampus(kampus)}` : lokasiKampus(kampus)}
          </span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <span className="rounded-full bg-cover-blue-bg px-2.5 py-1 text-[11px] font-semibold text-cover-blue-ink">{kampus.jenis}</span>
        {kampus.akreditasi && (
          <span className="rounded-full bg-surface-soft px-2.5 py-1 text-[11px] font-semibold text-space-2">
            {T.akreditasi} {kampus.akreditasi}
          </span>
        )}
        {kampus.peringkat && (
          <span className="inline-flex items-center gap-1 rounded-full bg-cover-orange-bg px-2.5 py-1 text-[11px] font-semibold text-cover-orange-ink">
            <Trophy size={11} aria-hidden="true" />
            {T.peringkat(kampus.peringkat)}
          </span>
        )}
        {kampus.instansi && <span className="rounded-full bg-surface-soft px-2.5 py-1 text-[11px] font-semibold text-space-2">{kampus.instansi}</span>}
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-rim pt-3 text-[13px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-space-2">
          <BookOpen size={15} aria-hidden="true" className="text-orbit-1" />
          {kampus.jumlahProdi ? T.prodi(kampus.jumlahProdi) : T.prodiNone}
        </span>
        {kampus.totalKursi !== null && (
          <span className="inline-flex items-center gap-1.5 text-prose">
            <Users size={15} aria-hidden="true" />
            {T.kursi(kampus.totalKursi)}
          </span>
        )}
      </div>
    </Link>
  );
}

/**
 * /kampus (Eksplor Kampus, SPEK 12D): hero bersama Eksplor Jurusan, pilihan jenis kampus
 * (PTN, PTS, kedinasan, luar negeri), provinsi atau negara, lalu kartu kampus.
 * Kata kunci, jenis, dan lokasi disimpan di URL.
 */
export default function KampusListPage() {
  usePageTitle(T.pageTitle);
  const [params, setParams] = useSearchParams();
  const jenis = isJenis(params.get("jenis")) ? (params.get("jenis") as JenisKampus) : null;
  const lokasi = params.get("lokasi") || null;
  const luarNegeri = jenis === "Luar Negeri";
  const [search, setSearch] = useState(params.get("q") ?? "");
  const [items, setItems] = useState<Kampus[] | null>(null);
  const [all, setAll] = useState<Kampus[]>([]);
  const [stats, setStats] = useState<KampusStats | null>(null);
  const [daftarLokasi, setDaftarLokasi] = useState<string[]>([]);
  const [contoh, setContoh] = useState<Record<string, Kampus[]>>({});

  useEffect(() => {
    let active = true;
    Promise.all([getKampusStats(), getKampusList(), getContohKampus(4, (k) => Boolean(logoKampus(k.id, k.slug)))]).then(([s, k, c]) => {
      if (!active) return;
      setStats(s);
      setAll(k);
      setContoh(c);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    getLokasiList(jenis).then((l) => active && setDaftarLokasi(l));
    return () => {
      active = false;
    };
  }, [jenis]);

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
    getKampusList({ search: query, jenis, lokasi }).then((data) => active && setItems(data));
    return () => {
      active = false;
    };
  }, [query, jenis, lokasi]);

  const jenisCount = useMemo(() => {
    const c: Record<string, number> = {};
    for (const k of all) c[k.jenis] = (c[k.jenis] ?? 0) + 1;
    return c;
  }, [all]);

  function setParam(key: string, value: string | null) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  }

  function resetAll() {
    setSearch("");
    setParams({}, { replace: true });
  }

  return (
    <div className="bg-surface-soft">
      <EksplorHero mode="kampus" stats={stats} />

      <div className={`${CONTAINER} flex flex-col gap-6 py-10 lg:py-16`}>
        {/* Jenis kampus sebagai kartu pilihan, provinsi/negara sebagai daftar pilihan. */}
        <h2 className="text-[22px] font-bold text-space-2 lg:text-[28px]">{T.jenisTitle}</h2>
        <EksplorSearch value={search} onChange={setSearch} label={EKSPLOR_HERO.kampus.searchLabel} placeholder={EKSPLOR_HERO.kampus.searchPlaceholder} />
        <ScrollRow label={T.jenisLabel} className="-mx-5 -mt-2 flex snap-x gap-3 overflow-x-auto scroll-smooth px-5 py-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 xl:mx-0 xl:grid xl:grid-cols-7 xl:px-0 [&::-webkit-scrollbar]:hidden">
          {[null, ...JENIS_KAMPUS].map((j) => (
            <JenisTile
              key={j ?? "semua"}
              jenis={j}
              count={j ? (jenisCount[j] ?? 0) : all.length}
              contoh={j ? (contoh[j] ?? []) : JENIS_KAMPUS.map((x) => contoh[x]?.[0]).filter(Boolean).slice(0, 4)}
              active={jenis === j}
              onClick={() => {
                setParams(
                  (prev) => {
                    const next = new URLSearchParams(prev);
                    if (j && jenis !== j) next.set("jenis", j);
                    else next.delete("jenis");
                    next.delete("lokasi");
                    return next;
                  },
                  { replace: true },
                );
              }}
            />
          ))}
        </ScrollRow>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite" className="text-sm text-prose">
            {items ? T.resultCount(items.length) : ""}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {lokasi && (
              <button type="button" onClick={() => setParam("lokasi", null)} className={segmentClass(false)}>
                {luarNegeri ? T.allNegara : T.allProvinsi}
              </button>
            )}
            <label>
              <span className="sr-only">{luarNegeri ? T.negaraLabel : T.provinsiLabel}</span>
              <select value={lokasi ?? ""} onChange={(e) => setParam("lokasi", e.target.value || null)} className={selectClass}>
                <option value="">{luarNegeri ? T.allNegara : T.allProvinsi}</option>
                {daftarLokasi.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {items === null ? (
          <PageLoader label={T.loading} />
        ) : items.length === 0 ? (
          <div className="rounded-card-lg bg-white">
            <EmptyState
              icon={SearchX}
              title={T.emptyTitle}
              description={T.emptyBody}
              action={
                <button type="button" onClick={resetAll} className="rounded-xl bg-orbit-1 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orbit-1/90">
                  {T.reset}
                </button>
              }
            />
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((k) => (
              <li key={k.id} className="flex">
                <KampusCard kampus={k} />
              </li>
            ))}
          </ul>
        )}

        <p className="inline-flex items-center gap-2 self-center rounded-full bg-white px-4 py-2 text-center text-[13px] text-prose shadow-card">
          <Info size={15} aria-hidden="true" className="shrink-0 text-orbit-1" />
          {T.dataNote}
        </p>
      </div>
    </div>
  );
}
