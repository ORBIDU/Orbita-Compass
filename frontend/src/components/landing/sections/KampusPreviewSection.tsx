import { useEffect, useState } from "react";
import type { Kampus } from "@/types/kampus";
import { KAMPUS_PREVIEW as T } from "@/content/landing";
import { ROUTES } from "@/config/navigation";
import { getKampusByIds } from "@/services/kampusService";
import KampusCard from "@/components/eksplor/KampusCard";
import Reveal from "../motion/Reveal";
import { CONTAINER, PillLink, SectionHead } from "../primitives";
import DoodleLatar from "@/components/landing/DoodleLatar";

const GRID = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6";

/**
 * Preview Eksplor Kampus di beranda (SPEK 12D): 6 kampus pilihan dari berbagai jenis
 * (content/landing.ts), lalu tombol ke /kampus. Dimuat terpisah (lazy) di LandingPage
 * karena kartunya memakai daftar semua logo kampus.
 */
export default function KampusPreviewSection() {
  const [items, setItems] = useState<Kampus[] | null>(null);

  useEffect(() => {
    let active = true;
    getKampusByIds(T.ids).then((data) => active && setItems(data));
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="kampus" className="relative isolate scroll-mt-16 bg-white pb-8 pt-[72px] lg:scroll-mt-20 lg:pb-10 lg:pt-[120px]">
      <DoodleLatar />
      <div className={`${CONTAINER} flex flex-col gap-10 lg:gap-14`}>
        <SectionHead kicker={T.kicker} title={T.title} subtitle={T.subtitle} />

        {items === null ? (
          <div aria-hidden="true" className={GRID}>
            {T.ids.map((id) => (
              <div key={id} className="h-[190px] animate-pulse rounded-[18px] bg-surface-soft motion-reduce:animate-none" />
            ))}
          </div>
        ) : (
          items.length > 0 && (
            <ul className={GRID}>
              {items.map((k, i) => (
                <Reveal as="li" key={k.id} delay={(i % 3) * 100} className="flex">
                  <KampusCard kampus={k} />
                </Reveal>
              ))}
            </ul>
          )
        )}

        <PillLink to={ROUTES.kampus} variant="outline" className="h-12 self-center lg:h-[52px]">
          {T.cta}
        </PillLink>
      </div>
    </section>
  );
}
