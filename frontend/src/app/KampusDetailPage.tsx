import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Award, BookOpen, Building2, ExternalLink, Globe2, Landmark, MapPin, Shield, Trophy, Users } from "lucide-react";
import type { Kampus, Prodi } from "@/types/kampus";
import { ROUTES } from "@/config/navigation";
import { KAMPUS_DETAIL as T } from "@/content/kampus";
import { getKampusDetail, isPtn, lokasiKampus } from "@/services/kampusService";
import DetailHero from "@/components/eksplor/DetailHero";
import { DETAIL_CONTAINER } from "@/components/eksplor/styles";
import KampusAvatar from "@/components/eksplor/KampusAvatar";
import KampusProdiTable from "@/components/eksplor/KampusProdiTable";
import { CONTAINER, pillClasses } from "@/components/landing/primitives";
import { ButtonLink } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import PageLoader from "@/components/ui/PageLoader";
import { usePageTitle } from "@/lib/usePageTitle";
import DoodleLatar from "@/components/landing/DoodleLatar";

/** Ringkasan, angka, dan catatan tabel sesuai jenis kampus. */
function profil(kampus: Kampus) {
  const lokasi = lokasiKampus(kampus);
  if (isPtn(kampus.jenis)) {
    return {
      summary: T.summary(kampus.nama, lokasi, kampus.jumlahProdi, kampus.totalKursi ?? 0),
      stats: [
        { icon: BookOpen, value: kampus.jumlahProdi, label: T.stats.prodi },
        { icon: Users, value: kampus.totalKursi, label: T.stats.kursi },
        { icon: Award, value: kampus.akreditasi ?? "–", label: T.stats.akreditasi },
      ],
      title: T.tableTitle,
      note: T.tableNote,
    };
  }
  if (kampus.jenis === "Kedinasan") {
    return {
      summary: T.summaryDinas(kampus.nama, kampus.instansi ?? "", kampus.kota ? `${kampus.kota}, ${lokasi}` : lokasi, kampus.jumlahProdi),
      stats: [
        { icon: BookOpen, value: kampus.jumlahProdi, label: T.stats.prodi },
        { icon: Shield, value: kampus.instansi ?? "–", label: T.stats.instansi },
        { icon: MapPin, value: lokasi, label: T.stats.lokasi },
      ],
      title: T.tableTitlePlain,
      note: T.tableNoteDinas,
    };
  }
  if (kampus.jenis === "Luar Negeri") {
    return {
      summary: T.summaryLuar(kampus.nama, lokasi, kampus.peringkat),
      stats: [
        { icon: Trophy, value: kampus.peringkat ? `#${kampus.peringkat}` : "–", label: T.stats.peringkat },
        { icon: Globe2, value: lokasi, label: T.stats.negara },
        { icon: BookOpen, value: kampus.jumlahProdi || "–", label: T.stats.prodi },
      ],
      title: T.tableTitlePlain,
      note: T.tableNoteLuar,
    };
  }
  return {
    summary: T.summaryPts(kampus.nama, lokasi, kampus.jumlahProdi),
    stats: [
      { icon: BookOpen, value: kampus.jumlahProdi, label: T.stats.prodi },
      { icon: Building2, value: kampus.bentuk, label: T.stats.jenis },
      { icon: Award, value: kampus.akreditasi ?? "–", label: T.stats.akreditasi },
    ],
    title: T.tableTitlePlain,
    note: T.tableNotePts,
  };
}

/** /kampus/:slug: profil singkat kampus dan semua prodinya (PTN dengan daya tampung SNBP 2026). */
export default function KampusDetailPage() {
  const { slug = "" } = useParams();
  const [data, setData] = useState<{ kampus: Kampus; prodi: Prodi[] } | null | undefined>(undefined);
  usePageTitle(data?.kampus.nama ?? T.breadcrumb);

  useEffect(() => {
    let active = true;
    setData(undefined);
    getKampusDetail(slug).then((d) => active && setData(d));
    return () => {
      active = false;
    };
  }, [slug]);

  if (data === undefined) return <PageLoader label={T.loading} />;
  if (data === null) {
    return (
      <div className={`${CONTAINER} py-16`}>
        <EmptyState
          icon={Landmark}
          title={T.notFoundTitle}
          description={T.notFoundBody}
          action={<ButtonLink to={ROUTES.kampus}>{T.back}</ButtonLink>}
        />
      </div>
    );
  }

  const { kampus, prodi } = data;
  const info = profil(kampus);
  return (
    <div className="relative isolate bg-surface-soft pb-14 lg:pb-20">
      <DoodleLatar ubin={10} />
      <DetailHero
        back={{ label: T.back, to: ROUTES.kampus }}
        avatar={<KampusAvatar kampus={kampus} className="h-16 w-16 text-lg sm:h-20 sm:w-20 sm:text-xl" />}
        badges={[kampus.jenis, kampus.bentuk, lokasiKampus(kampus)]}
        title={kampus.nama}
        summary={info.summary}
        actions={
          kampus.website ? (
            <a href={kampus.website} target="_blank" rel="noopener noreferrer" className={pillClasses("blue", "h-10 px-5 text-sm")}>
              {isPtn(kampus.jenis) || kampus.jenis === "PTS" ? T.website : T.websiteResmi}
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          ) : undefined
        }
        stats={info.stats}
      />

      <section aria-labelledby="prodi-title" className={`${DETAIL_CONTAINER} mt-10 flex flex-col gap-4 lg:mt-14`}>
        <header className="flex flex-col gap-1">
          <h2 id="prodi-title" className="text-[24px] font-bold leading-tight text-space-2 lg:text-[30px]">
            {info.title}
          </h2>
          {prodi.length > 0 && <p className="text-sm text-prose">{info.note}</p>}
        </header>
        {prodi.length > 0 ? (
          <KampusProdiTable prodi={prodi} jenis={kampus.jenis} />
        ) : (
          <div className="rounded-card-lg bg-white">
            <EmptyState icon={BookOpen} title={T.noProdiTitle} description={T.noProdiBody} />
          </div>
        )}
      </section>
    </div>
  );
}
