import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BarChart3, Briefcase, Code2, GraduationCap, Info, Landmark, Layers, Monitor, Shield, Sparkles, UserRound, Users, type LucideIcon } from "lucide-react";
import type { ProdiDiKampus, ProdiGroup } from "@/types/kampus";
import type { CareerIcon, JurusanDetail } from "@/types/jurusan";
import { ROUTES } from "@/config/navigation";
import { PRODI_DETAIL as T } from "@/content/kampus";
import { getProdiGroup } from "@/services/kampusService";
import { getJurusanDetail, getJurusanForProdi } from "@/services/jurusanService";
import { profilProdi } from "@/data/prodiProfil";
import { FOTO_JURUSAN, KREDIT_FOTO } from "@/data/jurusanFoto";
import FotoKredit from "@/components/jurusan/FotoKredit";
import DetailHero from "@/components/eksplor/DetailHero";
import { DETAIL_CONTAINER } from "@/components/eksplor/styles";
import DayaTampungTable from "@/components/eksplor/DayaTampungTable";
import { CONTAINER, pillClasses } from "@/components/landing/primitives";
import { ButtonLink } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import PageLoader from "@/components/ui/PageLoader";
import { usePageTitle } from "@/lib/usePageTitle";
import DoodleLatar from "@/components/landing/DoodleLatar";

const CAREER_ICON: Record<CareerIcon, LucideIcon> = {
  code: Code2,
  chart: BarChart3,
  monitor: Monitor,
  shield: Shield,
  sparkles: Sparkles,
  user: UserRound,
  briefcase: Briefcase,
};
const CAREER_TONES = ["bg-tint-blue-bg text-orbit-1", "bg-tint-orange-bg text-tint-orange-fg", "bg-tint-teal-bg text-tint-teal-fg", "bg-tint-navy-bg text-space-1"];
const H2 = "text-[22px] font-bold text-space-2 lg:text-[26px]";
const SIDE_CARD = "flex flex-col gap-3.5 rounded-[20px] border border-rim bg-white p-5 shadow-card sm:p-6";

interface Data {
  group: ProdiGroup;
  items: ProdiDiKampus[];
  /** Jurusan katalog yang sama (isi lebih spesifik), atau null. */
  katalog: JurusanDetail | null;
}

/**
 * /jurusan/prodi/:kunci: profil satu program studi (mis. Informatika S1) dan daya
 * tampungnya di semua PTN. Isi profil diambil dari katalog jurusan kalau ada, selain
 * itu gambaran umum per rumpun ilmu (data/prodiProfil.ts) yang diberi label perkiraan.
 */
export default function ProdiDayaTampungPage() {
  const { kunci = "" } = useParams();
  const [data, setData] = useState<Data | null | undefined>(undefined);
  const nama = data ? `${data.group.nama} (${data.group.jenjang})` : "";
  usePageTitle(data ? T.title(nama) : T.breadcrumb);

  useEffect(() => {
    let active = true;
    setData(undefined);
    getProdiGroup(kunci).then(async (d) => {
      if (!d) return active && setData(null);
      const ringkas = getJurusanForProdi(d.group.nama, d.group.jenjang);
      const katalog = ringkas ? await getJurusanDetail(ringkas.slug) : null;
      if (active) setData({ ...d, katalog });
    });
    return () => {
      active = false;
    };
  }, [kunci]);

  if (data === undefined) return <PageLoader label={T.loading} />;
  if (data === null) {
    return (
      <div className={`${CONTAINER} py-16`}>
        <EmptyState icon={GraduationCap} title={T.notFoundTitle} description={T.notFoundBody} action={<ButtonLink to={ROUTES.jurusan}>{T.back}</ButtonLink>} />
      </div>
    );
  }

  const { group, items, katalog } = data;
  const umum = profilProdi(group.nama);
  // Katalog dipakai kalau isinya ada; bagian yang kosong diisi gambaran umum rumpunnya.
  const isi = {
    about: katalog?.about.length ? katalog.about : umum.about.map((p) => p.replace("{nama}", group.nama)),
    topics: katalog?.topics.length ? katalog.topics : umum.topics,
    careers: katalog?.careers.length ? katalog.careers : umum.careers,
    subjects: katalog?.supportingSubjects.length ? katalog.supportingSubjects : umum.supportingSubjects,
  };
  const perkiraan = !katalog?.about.length;
  const fotoSlug = katalog && FOTO_JURUSAN[katalog.slug] ? katalog.slug : umum.foto;
  const foto = FOTO_JURUSAN[fotoSlug];
  // Nama prodi di kampus hanya perlu kolom sendiri kalau penulisannya berbeda-beda.
  const namaBeragam = new Set(items.map((i) => i.prodi.nama)).size > 1;

  return (
    <div className="relative isolate bg-surface-soft pb-14 lg:pb-20">
      <DoodleLatar ubin={10} />
      <DetailHero
        back={{ label: T.back, to: ROUTES.jurusan }}
        badges={[group.jenjang, T.rumpun(umum.rumpun)]}
        title={T.title(nama)}
        summary={T.summary(group.nama, group.jenjang, group.jumlahKampus)}
        actions={
          katalog ? (
            <Link to={ROUTES.jurusanDetail(katalog.slug)} className={pillClasses("blue", "h-10 px-5 text-sm")}>
              {T.kenali(katalog.name)}
            </Link>
          ) : undefined
        }
        stats={[
          { icon: Landmark, value: group.jumlahKampus, label: T.stats.kampus },
          { icon: Users, value: group.totalKursi, label: T.stats.kursi },
          { icon: Layers, value: group.jenjang, label: T.stats.jenjang },
        ]}
      />

      <div className={`${DETAIL_CONTAINER} mt-10 flex flex-col gap-10 lg:mt-14 lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-10`}>
        <div className="flex min-w-0 flex-col gap-10">
          {foto && (
            <figure className="relative overflow-hidden rounded-card-lg shadow-card">
              <img src={foto} alt="" loading="lazy" className="aspect-[16/7] w-full object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-space-2/60 via-transparent to-transparent" />
              <figcaption className="absolute bottom-4 left-5 right-5 text-lg font-bold text-white sm:text-2xl">{group.nama}</figcaption>
              <FotoKredit kredit={KREDIT_FOTO[fotoSlug]} />
            </figure>
          )}

          {perkiraan && (
            <p className="-mb-4 flex items-start gap-2 rounded-2xl bg-cover-blue-bg px-4 py-3 text-[13px] leading-relaxed text-cover-blue-ink">
              <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
              {T.perkiraan}
            </p>
          )}

          <section className="flex flex-col gap-3.5">
            <h2 className={H2}>{T.about}</h2>
            {isi.about.map((p, i) => (
              <p key={i} className="text-base leading-[1.75] text-prose lg:text-[17px]">
                {p}
              </p>
            ))}
          </section>

          <section className="flex flex-col gap-4">
            <h2 className={H2}>{T.topics}</h2>
            <ul className="flex flex-wrap gap-2.5">
              {isi.topics.map((t) => (
                <li key={t} className="rounded-xl border border-rim bg-white px-4 py-2.5 text-sm font-medium text-space-1 sm:text-[15px]">
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className={H2}>{T.careers}</h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {isi.careers.map((career, i) => {
                const Icon = CAREER_ICON[career.icon ?? "briefcase"];
                return (
                  <li key={career.title} className="flex items-center gap-3.5 rounded-2xl border border-rim bg-white p-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${CAREER_TONES[i % CAREER_TONES.length]}`}>
                      <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="text-base font-semibold text-space-2">{career.title}</span>
                      <span className="text-[13px] text-prose">{career.description}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <aside className="flex flex-col gap-5">
          <div className={SIDE_CARD}>
            <h3 className="text-lg font-bold text-space-2">{T.subjects}</h3>
            <ul className="flex flex-wrap gap-2">
              {isi.subjects.map((s) => (
                <li key={s} className="rounded-full border border-rim bg-surface-soft px-3 py-1.5 text-sm font-medium text-space-1">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className={SIDE_CARD}>
            <h3 className="text-lg font-bold text-space-2">{T.cocok}</h3>
            <ul className="flex flex-col gap-2">
              {umum.cocok.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-prose">
                  <Sparkles size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-sun-1" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className={SIDE_CARD}>
            <h3 className="text-lg font-bold text-space-2">{T.jalur}</h3>
            <ul className="flex flex-col gap-1.5 text-sm text-prose">
              {T.jalurList.map((j) => (
                <li key={j}>• {j}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section aria-labelledby="kampus-title" className={`${DETAIL_CONTAINER} mt-12 flex flex-col gap-4 lg:mt-16`}>
        <header className="flex flex-col gap-1">
          <h2 id="kampus-title" className="text-[24px] font-bold leading-tight text-space-2 lg:text-[30px]">
            {T.tableTitle}
          </h2>
          <p className="text-sm text-prose">{T.tableSubtitle(items[0]?.kampus.nama ?? "")}</p>
        </header>
        <DayaTampungTable items={items} showProdiName={namaBeragam} />
      </section>
    </div>
  );
}
