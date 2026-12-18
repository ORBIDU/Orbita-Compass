import { useEffect, useState } from "react";
import type { ProdiDiKampus } from "@/types/kampus";
import { JURUSAN_KAMPUS as T } from "@/content/kampus";
import { getKampusForJurusan } from "@/services/kampusService";
import PageLoader from "@/components/ui/PageLoader";
import DayaTampungTable from "./DayaTampungTable";

/**
 * "Kampus negeri yang membuka jurusan ini" di /jurusan/:slug: PTN dari data tim
 * beserta daya tampung SNBP 2026 (nama prodi di kampus bisa berbeda, mis.
 * "Teknik Informatika" untuk jurusan Informatika).
 */
export default function JurusanKampusSection({ slug }: { slug: string }) {
  const [items, setItems] = useState<ProdiDiKampus[] | null>(null);

  useEffect(() => {
    let active = true;
    setItems(null);
    getKampusForJurusan(slug).then((data) => active && setItems(data));
    return () => {
      active = false;
    };
  }, [slug]);

  const kampus = items ? new Set(items.map((i) => i.kampus.id)).size : 0;
  const kursi = items ? items.reduce((sum, i) => sum + i.prodi.dayaTampung, 0) : 0;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-[22px] font-bold text-space-2 lg:text-[26px]">{T.title}</h2>
        {items && items.length > 0 && <p className="text-sm text-prose">{T.summary(kampus, kursi)}</p>}
      </div>
      {items === null ? (
        <PageLoader label={T.loading} />
      ) : items.length === 0 ? (
        <p className="rounded-2xl bg-surface-soft px-5 py-4 text-sm text-prose">{T.none}</p>
      ) : (
        <DayaTampungTable items={items} compact />
      )}
    </section>
  );
}
