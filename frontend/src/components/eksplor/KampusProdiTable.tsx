import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Palette, Search } from "lucide-react";
import type { JenisKampus, Prodi } from "@/types/kampus";
import { ROUTES } from "@/config/navigation";
import { DAYA_TAMPUNG_TABLE as T, KAMPUS_DETAIL as D, SUMBER_DAYA_TAMPUNG } from "@/content/kampus";
import KursiBar from "./KursiBar";
import { segmentClass, selectClass } from "./styles";
import { isPtn } from "@/services/kampusService";

/** Nama prodi beserta label kecilnya. PTN: tautan ke daya tampung prodi itu di semua PTN. */
function NamaProdi({ prodi: p, ptn }: { prodi: Prodi; ptn: boolean }) {
  const isi = (
    <>
      <span className={`font-semibold leading-snug text-space-2 ${ptn ? "group-hover:text-orbit-1" : ""}`}>{p.nama}</span>
      {p.keterangan && <span className="text-[13px] leading-snug text-prose">{p.bidang ? p.keterangan : `${D.prospek}: ${p.keterangan}`}</span>}
      <span className="flex flex-wrap items-center gap-1.5">
        {p.jenjang && <span className="rounded-md bg-cover-blue-bg px-1.5 py-0.5 text-[11px] font-bold text-cover-blue-ink sm:hidden">{p.jenjang}</span>}
        {p.bidang && <span className="rounded-md bg-surface-soft px-1.5 py-0.5 text-[11px] font-semibold text-space-2 md:hidden">{p.bidang}</span>}
        {p.portofolio && (
          <span className="inline-flex items-center gap-1 rounded-md bg-cover-orange-bg px-1.5 py-0.5 text-[11px] font-semibold text-cover-orange-ink">
            <Palette size={12} aria-hidden="true" />
            {T.portofolio(p.portofolio)}
          </span>
        )}
      </span>
    </>
  );
  return ptn ? (
    <Link to={ROUTES.prodiDayaTampung(p.kunci)} className="group flex flex-col gap-1">
      {isi}
    </Link>
  ) : (
    <div className="flex flex-col gap-1">{isi}</div>
  );
}

const normalize = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").trim();

/**
 * Tabel prodi di satu kampus. PTN: nama prodi (membuka daya tampung prodi itu di semua
 * PTN), jenjang, tanda portofolio, dan daya tampung SNBP 2026. Kampus lain: nama prodi,
 * jenjang, dan keterangan (prospek karier kedinasan, nama asli dan bidang luar negeri).
 * Bisa dicari dan disaring per jenjang, atau per bidang untuk kampus luar negeri.
 */
export default function KampusProdiTable({ prodi, jenis }: { prodi: Prodi[]; jenis: JenisKampus }) {
  const ptn = isPtn(jenis);
  const [search, setSearch] = useState("");
  const [jenjang, setJenjang] = useState<string | null>(null);
  const [bidang, setBidang] = useState<string | null>(null);
  const daftarJenjang = useMemo(() => [...new Set(prodi.map((p) => p.jenjang).filter(Boolean))].sort(), [prodi]);
  const daftarBidang = useMemo(() => [...new Set(prodi.map((p) => p.bidang).filter((b): b is string => !!b))].sort((a, b) => a.localeCompare(b, "id")), [prodi]);
  const adaJenjang = daftarJenjang.length > 0;
  const q = normalize(search);
  const rows = prodi.filter(
    (p) => (!jenjang || p.jenjang === jenjang) && (!bidang || p.bidang === bidang) && (!q || normalize(`${p.nama} ${p.keterangan ?? ""}`).includes(q)),
  );
  const max = Math.max(0, ...prodi.map((p) => p.dayaTampung ?? 0));
  const kolom = 2 + (adaJenjang ? 1 : 0) + (ptn || daftarBidang.length ? 1 : 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-[360px]">
          <span className="sr-only">{D.searchLabel}</span>
          <Search size={17} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-prose-dim" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={D.searchPlaceholder}
            className="h-11 w-full rounded-full border border-rim bg-white pl-10 pr-4 text-sm text-space-2 shadow-card placeholder:text-prose-dim focus:border-orbit-1 focus:outline-none"
          />
        </label>
        {daftarBidang.length > 1 && (
          <label>
            <span className="sr-only">{D.bidang}</span>
            <select value={bidang ?? ""} onChange={(e) => setBidang(e.target.value || null)} className={selectClass}>
              <option value="">{`Semua ${D.bidang.toLowerCase()}`}</option>
              {daftarBidang.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </label>
        )}
        {daftarJenjang.length > 1 && (
          <div role="group" aria-label={T.jenjang} className="flex flex-wrap gap-2">
            {[null, ...daftarJenjang].map((j) => (
              <button key={j ?? "semua"} type="button" aria-pressed={jenjang === j} onClick={() => setJenjang(j)} className={segmentClass(jenjang === j)}>
                {j ?? D.allJenjang}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-card-lg border border-rim bg-white">
        <table className="w-full border-collapse text-left">
          <thead className="bg-surface-soft text-xs font-bold uppercase tracking-[0.6px] text-prose">
            <tr>
              <th scope="col" className="w-12 px-4 py-3 text-center sm:px-5">
                #
              </th>
              <th scope="col" className="px-2 py-3">
                {T.prodi}
              </th>
              {adaJenjang && (
                <th scope="col" className="hidden px-4 py-3 sm:table-cell">
                  {T.jenjang}
                </th>
              )}
              {ptn ? (
                <th scope="col" className="px-4 py-3 text-right sm:px-5">
                  <span className="hidden sm:inline">{T.dayaTampung}</span>
                  <span className="sm:hidden">{T.dayaTampungShort}</span>
                </th>
              ) : (
                daftarBidang.length > 0 && (
                  <th scope="col" className="hidden px-4 py-3 md:table-cell">
                    {D.bidang}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={kolom} className="px-5 py-8 text-center text-sm text-prose">
                  {D.emptyFiltered}
                </td>
              </tr>
            ) : (
              rows.map((p, i) => (
                <tr key={p.id} className="border-t border-rim align-middle transition hover:bg-surface-soft/60">
                  <td className="px-4 py-3.5 text-center text-sm tabular-nums text-prose-dim sm:px-5">{i + 1}</td>
                  <td className="px-2 py-3.5">
                    <NamaProdi prodi={p} ptn={ptn} />
                  </td>
                  {adaJenjang && (
                    <td className="hidden px-4 py-3.5 sm:table-cell">
                      {p.jenjang && <span className="rounded-md bg-cover-blue-bg px-1.5 py-0.5 text-xs font-bold text-cover-blue-ink">{p.jenjang}</span>}
                    </td>
                  )}
                  {ptn ? (
                    <td className="px-4 py-3.5 sm:px-5">
                      <KursiBar value={p.dayaTampung ?? 0} max={max} />
                    </td>
                  ) : (
                    daftarBidang.length > 0 && <td className="hidden px-4 py-3.5 text-sm text-prose md:table-cell">{p.bidang}</td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {ptn && <p className="text-xs text-prose-dim">{SUMBER_DAYA_TAMPUNG}</p>}
    </div>
  );
}
