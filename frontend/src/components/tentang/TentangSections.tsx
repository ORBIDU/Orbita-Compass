import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { TENTANG_CERITA as C, TENTANG_NILAI as N } from "@/content/tentangKami";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CONTAINER } from "@/components/landing/primitives";
import Reveal from "@/components/landing/motion/Reveal";
import DoodleLatar from "@/components/landing/DoodleLatar";
import persimpangan from "@/assets/publik/tentang/persimpangan.webp";

/**
 * Seberapa jauh elemen sudah dilewati saat di-scroll (0 = baru masuk dari bawah
 * layar, 1 = sudah sampai sepertiga atas layar). Selalu 1 kalau animasi dikurangi.
 */
function useKemajuanGulir<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const diam = useReducedMotion();
  const [kemajuan, setKemajuan] = useState(diam ? 1 : 0);

  useEffect(() => {
    if (diam) return;
    let bingkai = 0;
    const hitung = () => {
      bingkai = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const mulai = vh * 0.9;
      const selesai = vh * 0.35;
      setKemajuan(Math.min(1, Math.max(0, (mulai - r.top) / (mulai - selesai + r.height * 0.6))));
    };
    const saatGulir = () => {
      if (!bingkai) bingkai = requestAnimationFrame(hitung);
    };
    hitung();
    window.addEventListener("scroll", saatGulir, { passive: true });
    window.addEventListener("resize", saatGulir);
    return () => {
      window.removeEventListener("scroll", saatGulir);
      window.removeEventListener("resize", saatGulir);
      cancelAnimationFrame(bingkai);
    };
  }, [diam]);

  return { ref, kemajuan: diam ? 1 : kemajuan };
}

/**
 * "Cerita kami": satu kalimat besar yang kata-katanya menyala satu per satu
 * mengikuti scroll; dua kata terakhir menyala dengan gradient biru.
 */
export function CeritaSection() {
  const { ref, kemajuan } = useKemajuanGulir<HTMLParagraphElement>();
  const kata = C.kutipan.split(" ");
  const menyala = Math.round(kemajuan * kata.length);

  return (
    <section id="cerita" aria-labelledby="tentang-cerita" className="relative isolate overflow-hidden bg-white py-24 lg:py-36">
      <DoodleLatar ubin={4} />
      <div className={`${CONTAINER} grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14`}>
        <div>
          <h2 id="tentang-cerita" className="text-xs font-bold uppercase tracking-[0.14em] text-orbit-1 lg:text-sm">
            {C.kicker}
          </h2>
          <p ref={ref} className="mt-6 text-balance text-[30px] font-bold leading-[1.2] tracking-[-0.5px] sm:text-[42px] lg:text-[50px] lg:tracking-[-1.2px] xl:text-[56px]">
            {kata.map((k, i) => {
              const nyala = i < menyala;
              const akhir = i >= kata.length - 2;
              return (
                <span key={i}>
                  <span
                    className={`transition-colors duration-500 ${
                      nyala ? (akhir ? "bg-gradient-orbit bg-clip-text text-transparent" : "text-space-2") : "text-space-2/15"
                    }`}
                  >
                    {k}
                  </span>{" "}
                </span>
              );
            })}
          </p>
          <Reveal>
            <p className="mt-8 max-w-[640px] text-base leading-relaxed text-prose lg:text-lg">{C.body}</p>
          </Reveal>
        </div>
        <Reveal delay={150} className="mx-auto w-full max-w-[360px] lg:max-w-[440px]">
          <img src={persimpangan} alt={C.ilustrasiAlt} width={1000} height={1144} loading="lazy" className="w-full motion-safe:animate-ob-float" />
        </Reveal>
      </div>
    </section>
  );
}

/** Mini animasi "Kenali dirimu": batang grafik yang naik-turun. */
function GambarKenali() {
  const tinggi = [55, 85, 40, 100, 70];
  return (
    <div className="flex h-24 items-end gap-2.5">
      {tinggi.map((t, i) => (
        <span
          key={i}
          className={`w-5 origin-bottom rounded-t-lg motion-safe:animate-ob-batang ${i === 3 ? "bg-gradient-sun" : "bg-gradient-orbit"}`}
          style={{ height: `${t}%`, animationDelay: `${-i * 0.35}s` }}
        />
      ))}
    </div>
  );
}

/** Mini animasi "Temukan arahmu": kompas dengan jarum yang mencari arah. */
function GambarArah() {
  return (
    <svg viewBox="0 0 100 100" className="h-28 w-28" aria-hidden="true">
      <circle cx="50" cy="50" r="44" className="fill-white stroke-orbit-2/30" strokeWidth="3" />
      <circle cx="50" cy="50" r="34" fill="none" className="stroke-orbit-2/20" strokeWidth="2" strokeDasharray="2 6" />
      {["U", "T", "S", "B"].map((t, i) => (
        <text key={t} x={50 + 26 * Math.sin((i * Math.PI) / 2)} y={54 - 26 * Math.cos((i * Math.PI) / 2)} textAnchor="middle" className="fill-prose-dim text-[9px] font-bold">
          {t}
        </text>
      ))}
      <g className="origin-center [transform-box:view-box] motion-safe:animate-ob-jarum">
        <polygon points="50,16 56,50 44,50" className="fill-sun-1" />
        <polygon points="50,84 56,50 44,50" className="fill-space-2" />
      </g>
      <circle cx="50" cy="50" r="5" className="fill-white stroke-space-2" strokeWidth="2" />
    </svg>
  );
}

/** Mini animasi "Mulai langkahmu": daftar target yang tercentang bergiliran. */
function GambarLangkah() {
  return (
    <ul className="flex w-full max-w-[200px] flex-col gap-2.5">
      {[0, 1, 2].map((i) => (
        <li key={i} className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 shadow-soft">
          <span className="relative grid h-5 w-5 shrink-0 place-items-center rounded-full ring-2 ring-rim">
            <span
              className="absolute inset-0 grid place-items-center rounded-full bg-tint-green-fg text-white motion-safe:animate-ob-centang"
              style={{ animationDelay: `${i * 0.7}s` }}
            >
              <Check size={12} strokeWidth={3.5} aria-hidden="true" />
            </span>
          </span>
          <span className="h-2 flex-1 rounded-full bg-surface-track" style={{ maxWidth: `${90 - i * 18}%` }} />
        </li>
      ))}
    </ul>
  );
}

const GAMBAR = { kenali: GambarKenali, arah: GambarArah, langkah: GambarLangkah } as const;
const LATAR = ["from-cloud to-white", "from-tint-amber-soft to-white", "from-tint-green-bg to-white"];

/** "Yang kami pegang": tiga kartu nilai, masing-masing dengan mini animasi. */
export function NilaiSection() {
  return (
    <section aria-labelledby="tentang-nilai" className="relative isolate overflow-hidden bg-surface-soft py-20 lg:py-28">
      <DoodleLatar ubin={2} />
      <div className={`${CONTAINER} max-w-[1240px]`}>
        <Reveal className="mx-auto max-w-[720px] text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-orbit-1 lg:text-sm">{N.kicker}</span>
          <h2 id="tentang-nilai" className="mt-3 text-balance text-[30px] font-bold leading-tight text-space-2 sm:text-[38px] lg:text-[46px]">
            {N.titleLead} <span className="bg-gradient-sun-x bg-clip-text text-transparent">{N.titleAccent}</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16 lg:gap-7">
          {N.items.map((n, i) => {
            const Gambar = GAMBAR[n.ikon];
            return (
              <Reveal key={n.title} delay={i * 120} className="group h-full">
                <article className="flex h-full flex-col rounded-[28px] bg-white p-3 shadow-card ring-1 ring-rim-faint transition duration-300 group-hover:-translate-y-2 group-hover:shadow-lift">
                  <div className={`grid h-44 place-items-center rounded-[22px] bg-gradient-to-br ${LATAR[i]}`}>
                    <Gambar />
                  </div>
                  <div className="px-4 pb-5 pt-6">
                    <h3 className="text-xl font-bold text-space-2 lg:text-2xl">{n.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-prose">{n.body}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
