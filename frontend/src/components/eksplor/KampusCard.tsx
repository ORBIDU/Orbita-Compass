import { Link } from "react-router-dom";
import { BookOpen, MapPin, Trophy, Users } from "lucide-react";
import type { Kampus } from "@/types/kampus";
import { ROUTES } from "@/config/navigation";
import { KAMPUS_LIST as T } from "@/content/kampus";
import { lokasiKampus } from "@/services/kampusService";
import KampusAvatar from "./KampusAvatar";

/** Kartu satu kampus: logo, nama, lokasi, label jenis/akreditasi, jumlah prodi, dan kursi SNBP. Dipakai di /kampus dan preview beranda. */
export default function KampusCard({ kampus }: { kampus: Kampus }) {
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
