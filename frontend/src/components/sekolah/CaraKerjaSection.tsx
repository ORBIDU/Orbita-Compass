import { Compass, Flag, HeartHandshake, PencilLine, School, type LucideIcon } from "lucide-react";
import { SEKOLAH_LANGKAH as L } from "@/content/untukSekolah";
import { CONTAINER } from "@/components/landing/primitives";
import Reveal from "@/components/landing/motion/Reveal";
import DoodleLatar from "@/components/landing/DoodleLatar";
import { Jalur, Langkah, type Ekspresi } from "@/components/landing/RoadmapMaskot";
import gedung from "@/assets/publik/sekolah/sekolah-gedung-ikon.webp";
import pensil from "@/assets/latihan/pensil.webp";
import bohlam from "@/assets/latihan/bohlam.webp";
import topi from "@/assets/latihan/topi.webp";
import buku from "@/assets/latihan/buku.webp";

type Ikon = (typeof L.steps)[number]["ikon"];

/** Gambar 3D di sisi lain tiap langkah, ikon kecil di label, dan ekspresi maskotnya. */
const LANGKAH: Record<Ikon, { gambar: string; icon: LucideIcon; ekspresi: Ekspresi; rot: number }> = {
  sekolah: { gambar: gedung, icon: School, ekspresi: { eyes: "normal", mouth: "lebar", tilt: -6 }, rot: -6 },
  pensil: { gambar: pensil, icon: PencilLine, ekspresi: { eyes: "normal", mouth: "o", lookX: 8, lookY: -6, tilt: 6, tanda: "penasaran" }, rot: 14 },
  bohlam: { gambar: bohlam, icon: Compass, ekspresi: { eyes: "api", mouth: "buka", tilt: -4 }, rot: -10 },
  topi: { gambar: topi, icon: Flag, ekspresi: { eyes: "normal", mouth: "senyum", lookX: -8, lookY: -7, tilt: -8 }, rot: 10 },
  buku: { gambar: buku, icon: HeartHandshake, ekspresi: { eyes: "normal", mouth: "lebar", tilt: 6 }, rot: -8 },
};

/** "Cara kerjanya": lima langkah di jalur roadmap dengan maskot, tanpa nomor. */
export default function CaraKerjaSection() {
  return (
    <section id="cara-kerja" aria-labelledby="sekolah-cara" className="relative isolate scroll-mt-20 overflow-hidden bg-white py-16 lg:py-24">
      <DoodleLatar ubin={6} />
      <div className={`${CONTAINER} relative`}>
        <Reveal className="mx-auto max-w-[760px] text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-orbit-1 lg:text-sm">{L.kicker}</span>
          <h2 id="sekolah-cara" className="mt-3 text-balance text-[30px] font-bold leading-tight text-space-2 sm:text-[38px] lg:text-[46px]">
            {L.titleLead} <span className="bg-gradient-sun-x bg-clip-text text-transparent">{L.titleAccent}</span>
          </h2>
          <p className="mt-3 text-base text-prose lg:text-lg">{L.subtitle}</p>
        </Reveal>
        <ol className="relative mx-auto mt-14 max-w-[1080px] lg:mt-20">
          <Jalur id="jalur-sekolah" />
          {L.steps.map((s, i) => {
            const d = LANGKAH[s.ikon];
            return (
              <Langkah key={s.kicker} ekspresi={d.ekspresi} icon={d.icon} kicker={s.kicker} titleAccent={s.titleAccent} title={s.title} body={s.body} balik={i % 2 === 1} padat>
                <img
                  src={d.gambar}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="h-24 w-24 select-none object-contain drop-shadow-[0_16px_22px_rgba(16,26,51,0.18)] motion-safe:animate-ob-float sm:h-28 sm:w-28 lg:h-40 lg:w-40"
                  style={{ rotate: `${d.rot}deg`, animationDelay: `${-i * 0.9}s` }}
                />
              </Langkah>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
