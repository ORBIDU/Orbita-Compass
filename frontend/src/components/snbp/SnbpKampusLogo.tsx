import { Landmark } from "lucide-react";
import { inisialKampus, kampusLogo } from "@/lib/kampusLogo";
import { logoKampus } from "@/lib/kampusLogoSemua";
import ptn from "@/data/kampus/ptn.json";

const kunciNama = (nama: string) => nama.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const slugNama = (nama: string) => kunciNama(nama).replace(/ /g, "-");

/** Nama kampus → id katalog (mis. "universitas indonesia" → "U15"), untuk mencari file logonya. */
const ID_DARI_NAMA = new Map((ptn as { id: string; nama: string }[]).map((k) => [kunciNama(k.nama), k.id]));

/**
 * Cari logo: id kampus SNBP (kalau sama dengan id katalog), lalu slug nama (logo beranda),
 * lalu id katalog yang namanya sama. id dari backend/dummy (mis. univ-311) tidak selalu
 * sama dengan id katalog, jadi nama dipakai sebagai cadangan.
 */
function cariLogo(id?: string, nama?: string): string | undefined {
  const dariId = id ? logoKampus(id, "") : undefined;
  if (dariId || !nama) return dariId;
  const idKatalog = ID_DARI_NAMA.get(kunciNama(nama));
  return kampusLogo(slugNama(nama)) ?? (idKatalog ? logoKampus(idKatalog, "") : undefined);
}

/**
 * Logo kampus di Siap SNBP. Tanpa file logo: singkatan nama. Tanpa kampus: ikon kosong.
 */
export default function SnbpKampusLogo({ id, nama, className = "h-12 w-12" }: { id?: string; nama?: string; className?: string }) {
  const logo = cariLogo(id, nama);
  if (logo) {
    return (
      <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-2xl border border-rim bg-white p-1.5 shadow-card ${className}`}>
        <img src={logo} alt="" loading="lazy" className="h-full w-full object-contain" />
      </span>
    );
  }
  if (nama) {
    return (
      <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-2xl bg-gradient-orbit text-xs font-bold text-white shadow-card ${className}`}>
        {inisialKampus(nama)}
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-2xl border-[1.5px] border-dashed border-rim-box bg-white text-prose-dim ${className}`}>
      <Landmark size={20} />
    </span>
  );
}
