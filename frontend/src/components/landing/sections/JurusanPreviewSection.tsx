import { useEffect, useState } from "react";
import type { JurusanSummary } from "@/types/jurusan";
import { JURUSAN_PREVIEW as T, JURUSAN_SECTION } from "@/content/landing";
import { ROUTES } from "@/config/navigation";
import { getJurusanBySlugs } from "@/services/jurusanService";
import JurusanCard from "@/components/jurusan/JurusanCard";
import Reveal from "../motion/Reveal";
import { CONTAINER, PillLink, SectionHead } from "../primitives";
import DoodleLatar from "@/components/landing/DoodleLatar";

const GRID = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6";

/**
 * Preview Eksplor Jurusan di beranda (SPEK bagian 13): 6 jurusan pilihan
 * (content/landing.ts), lalu tombol ke /jurusan untuk melihat semuanya.
 */
export default function JurusanPreviewSection() {
  const [items, setItems] = useState<JurusanSummary[] | null>(null);

  useEffect(() => {
    let active = true;
    getJurusanBySlugs(T.slugs).then((data) => active && setItems(data));
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="jurusan" className="relative isolate scroll-mt-16 bg-white pb-8 pt-[72px] lg:scroll-mt-20 lg:pb-10 lg:pt-[120px]">
      <DoodleLatar />
      <div className={`${CONTAINER} flex flex-col gap-10 lg:gap-14`}>
        <SectionHead kicker={T.kicker} title={T.title} subtitle={T.subtitle} />

        {items === null ? (
          <div aria-hidden="true" className={GRID}>
            {T.slugs.map((slug) => (
              <div key={slug} className="h-[300px] animate-pulse rounded-[18px] bg-surface-soft motion-reduce:animate-none" />
            ))}
          </div>
        ) : (
          items.length > 0 && (
            <ul className={GRID}>
              {items.map((j, i) => (
                <Reveal as="li" key={j.slug} delay={(i % 3) * 100} className="grid">
                  <JurusanCard jurusan={j} photoPlaceholder={JURUSAN_SECTION.photoPlaceholder} />
                </Reveal>
              ))}
            </ul>
          )
        )}

        <PillLink to={ROUTES.jurusan} variant="outline" className="h-12 self-center lg:h-[52px]">
          {T.cta}
        </PillLink>
      </div>
    </section>
  );
}
