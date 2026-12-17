import { KAMPUS_STRIP } from "@/content/landing";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";

type Campus = (typeof KAMPUS_STRIP.ptn)[number];

// Logo kampus diambil otomatis dari assets/publik/kampus/<slug>.svg|png|webp.
// Kampus yang belum punya file logo tampil sebagai singkatan namanya.
const LOGO_FILES = import.meta.glob<string>("../../../assets/publik/kampus/*.{svg,png,webp}", {
  eager: true,
  import: "default",
});
const LOGOS: Record<string, string> = Object.fromEntries(
  Object.entries(LOGO_FILES).map(([path, url]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), url]),
);

function CampusCard({ campus }: { campus: Campus }) {
  const logo = LOGOS[campus.slug];
  return (
    <li
      title={campus.name}
      className="flex h-[72px] w-[168px] shrink-0 items-center gap-3 rounded-card border border-line bg-white px-4 shadow-chip transition-transform duration-300 hover:-translate-y-1 lg:h-20 lg:w-[196px] xl:w-[224px]"
    >
      {logo ? (
        <img src={logo} alt="" loading="lazy" className="h-10 w-10 shrink-0 object-contain lg:h-12 lg:w-12" />
      ) : (
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-orbit text-[11px] font-bold text-white lg:h-12 lg:w-12 lg:text-xs">
          {campus.short.slice(0, 5)}
        </span>
      )}
      <span className="flex min-w-0 flex-col">
        <span className="text-sm font-bold text-space-1">{campus.short}</span>
        <span className="line-clamp-2 text-[11px] leading-tight text-space-2">{campus.name}</span>
      </span>
    </li>
  );
}

/**
 * Satu baris logo yang bergeser terus-menerus. Isinya digandakan, lalu digeser
 * 50%, jadi ujung dan awalnya menyambung tanpa jeda. `reverse` → bergerak ke kanan.
 * Logo yang sama tidak pernah terlihat dua kali sekaligus (lihat lebar maksimal
 * di KampusMarqueeSection).
 * Pembaca layar hanya membaca salinan pertama.
 */
function MarqueeRow({ campuses, reverse = false }: { campuses: readonly Campus[]; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className={`flex w-max gap-4 py-2 group-hover:[animation-play-state:paused] lg:gap-5 xl:gap-6 ${
          reverse ? "motion-safe:animate-ob-marquee-balik" : "motion-safe:animate-ob-marquee"
        }`}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex gap-4 lg:gap-5 xl:gap-6">
            {campuses.map((c) => (
              <CampusCard key={c.slug} campus={c} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/**
 * Carousel logo kampus tepat di bawah hero: dua baris, satu ke kiri dan satu ke
 * kanan, berulang tanpa henti. Berhenti saat disorot mouse, saat section tidak
 * terlihat, dan diam kalau pengguna meminta animasi dikurangi.
 */
export default function KampusMarqueeSection() {
  const ref = usePauseOffscreen<HTMLElement>();

  return (
    <section ref={ref} aria-label={KAMPUS_STRIP.label} className="relative bg-white py-10 lg:py-14">
      <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.12em] text-space-2 lg:mb-7 lg:text-sm">
        {KAMPUS_STRIP.label}
      </p>
      {/* Lebar maksimal 1440px: satu putaran (8 kartu) selalu lebih panjang dari area
          yang terlihat ditambah satu kartu, jadi logo kembar tidak pernah tampil bersamaan. */}
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 lg:gap-4">
        <MarqueeRow campuses={KAMPUS_STRIP.ptn} />
        <MarqueeRow campuses={KAMPUS_STRIP.lainnya} reverse />
      </div>
    </section>
  );
}
