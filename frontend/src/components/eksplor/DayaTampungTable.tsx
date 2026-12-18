import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import type { ProdiDiKampus } from "@/types/kampus";
import { ROUTES } from "@/config/navigation";
import { DAYA_TAMPUNG_TABLE as T, SUMBER_DAYA_TAMPUNG } from "@/content/kampus";
import KampusAvatar from "./KampusAvatar";
import KursiBar from "./KursiBar";
import { selectClass } from "./styles";

const INITIAL = 15;

interface DayaTampungTableProps {
  items: ProdiDiKampus[];
  /** Tampilkan nama prodi di kampus (untuk jurusan yang mencakup beberapa nama prodi). */
  showProdiName?: boolean;
  /** Kolom sempit (mis. kolom utama detail jurusan): nama prodi dan jenjang selalu di bawah nama kampus. */
  compact?: boolean;
}

/**
 * Tabel "kampus yang membuka prodi ini": kampus, nama prodi di kampus, jenjang,
 * dan daya tampung SNBP 2026 dengan batang perbandingan. Bisa disaring per provinsi.
 */
export default function DayaTampungTable({ items, showProdiName = true, compact = false }: DayaTampungTableProps) {
  // Kolom tambahan muncul mulai lebar tertentu; versi ringkas tidak pernah memunculkannya.
  const wide = compact ? "hidden" : "hidden md:table-cell";
  const mid = compact ? "hidden" : "hidden sm:table-cell";
  const subLine = compact ? "" : "md:hidden";
  const subJenjang = compact ? "" : "sm:hidden";
  const [provinsi, setProvinsi] = useState("");
  const [expanded, setExpanded] = useState(false);
  const daftarProvinsi = useMemo(() => [...new Set(items.map((i) => i.kampus.provinsi))].sort((a, b) => a.localeCompare(b, "id")), [items]);
  const rows = provinsi ? items.filter((i) => i.kampus.provinsi === provinsi) : items;
  const shown = expanded ? rows : rows.slice(0, INITIAL);
  const max = Math.max(0, ...items.map((i) => i.prodi.dayaTampung));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-prose">
          {T.count(rows.length, new Set(rows.map((r) => r.kampus.id)).size)}
        </p>
        {daftarProvinsi.length > 1 && (
          <label className="flex items-center gap-2 text-sm text-prose">
            <span className="sr-only">{T.provinsiLabel}</span>
            <select
              value={provinsi}
              onChange={(e) => {
                setProvinsi(e.target.value);
                setExpanded(false);
              }}
              className={selectClass}
            >
              <option value="">{T.allProvinsi}</option>
              {daftarProvinsi.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="overflow-x-auto rounded-card-lg border border-rim bg-white">
        <table className="w-full border-collapse text-left">
          <thead className="bg-surface-soft text-xs font-bold uppercase tracking-[0.6px] text-prose">
            <tr>
              <th scope="col" className="px-4 py-3 sm:px-5">
                {T.kampus}
              </th>
              {showProdiName && (
                <th scope="col" className={`${wide} px-4 py-3`}>
                  {T.namaDiKampus}
                </th>
              )}
              <th scope="col" className={`${mid} px-4 py-3`}>
                {T.jenjang}
              </th>
              <th scope="col" className="px-4 py-3 text-right sm:px-5">
                <span className={compact ? "hidden" : "hidden sm:inline"}>{T.dayaTampung}</span>
                <span className={compact ? "" : "sm:hidden"}>{T.dayaTampungShort}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-8 text-center text-sm text-prose">
                  {T.emptyFiltered}
                </td>
              </tr>
            ) : (
              shown.map(({ prodi, kampus }) => (
                <tr key={prodi.id} className="border-t border-rim align-middle transition hover:bg-surface-soft/60">
                  <td className="px-4 py-3.5 sm:px-5">
                    <Link to={ROUTES.kampusDetail(kampus.slug)} className="group flex items-center gap-3">
                      <KampusAvatar kampus={kampus} className="hidden h-10 w-10 text-xs sm:grid" />
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="font-semibold leading-snug text-space-2 group-hover:text-orbit-1">{kampus.nama}</span>
                        <span className="inline-flex items-center gap-1 text-[13px] text-prose">
                          <MapPin size={13} aria-hidden="true" />
                          {kampus.provinsi}
                        </span>
                        {/* HP/tablet kecil: nama prodi dan jenjang pindah ke bawah nama kampus. */}
                        <span className={`text-[13px] text-prose ${subLine}`}>
                          {showProdiName && prodi.nama}
                          <span className={subJenjang}>
                            {showProdiName ? " · " : ""}
                            {prodi.jenjang}
                          </span>
                        </span>
                      </span>
                    </Link>
                  </td>
                  {showProdiName && <td className={`${wide} px-4 py-3.5 text-sm text-space-2`}>{prodi.nama}</td>}
                  <td className={`${mid} px-4 py-3.5`}>
                    <span className="rounded-md bg-cover-blue-bg px-1.5 py-0.5 text-xs font-bold text-cover-blue-ink">{prodi.jenjang}</span>
                  </td>
                  <td className="px-4 py-3.5 sm:px-5">
                    <KursiBar value={prodi.dayaTampung} max={max} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p className="text-xs text-prose-dim">{SUMBER_DAYA_TAMPUNG}</p>
        {rows.length > INITIAL && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="rounded-full border border-rim bg-white px-5 py-2 text-sm font-semibold text-space-2 shadow-card hover:border-orbit-2/50"
          >
            {expanded ? T.showLess : T.showAll(rows.length)}
          </button>
        )}
      </div>
    </div>
  );
}
