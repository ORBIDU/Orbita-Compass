import { useId, useState } from "react";
import { GraduationCap, Info, Landmark, ListChecks, MessageCircle, Plus, Rocket, School, type LucideIcon } from "lucide-react";
import { FAQ_HEAD, FAQ_LIST, type FaqIcon } from "@/content/faq";
import { whatsappLink } from "@/config/brand";
import { JudulAksen, PillExternal } from "@/components/landing/primitives";
import DoodleLatar from "@/components/landing/DoodleLatar";
import ScrollRow from "@/components/eksplor/ScrollRow";
import MascotFigure from "@/components/mascot/MascotFigure";

const ICONS: Record<FaqIcon, LucideIcon> = {
  info: Info,
  rocket: Rocket,
  graduation: GraduationCap,
  list: ListChecks,
  school: School,
  snbp: Landmark,
};

/**
 * FAQ di beranda. Kategori jadi tab di atas (HP: digeser), lalu hanya pertanyaan
 * kategori yang dipilih yang tampil, supaya section tidak memanjang. Di laptop ada
 * kartu maskot "Masih bingung?" di sebelah kiri.
 */
export default function FaqList() {
  const cats = FAQ_LIST.categories;
  const [active, setActive] = useState(cats[0].id);
  // Pertanyaan pertama tiap kategori terbuka.
  const [open, setOpen] = useState<string | null>(`${cats[0].id}-0`);
  const baseId = useId();
  const cat = cats.find((c) => c.id === active) ?? cats[0];
  const T = FAQ_LIST.tanya;

  function pilih(id: string) {
    setActive(id);
    setOpen(`${id}-0`);
  }

  return (
    <section id="faq" aria-label={FAQ_HEAD.kicker} className="relative isolate scroll-mt-16 overflow-hidden bg-masalah-glow py-16 lg:scroll-mt-20 lg:py-24">
      <DoodleLatar ubin={6} />
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <header className="mx-auto flex max-w-[720px] flex-col items-center gap-3 text-center">
          <JudulAksen lead={FAQ_HEAD.titleLead} accent={FAQ_HEAD.titleAccent} />
          <p className="text-base leading-[1.65] text-prose lg:text-lg">{FAQ_HEAD.body}</p>
        </header>

        {/* Tab kategori */}
        <div className="mt-8 lg:mt-10">
          <ScrollRow
            label={FAQ_LIST.categoriesLabel}
            className="-mx-5 flex snap-x scroll-px-5 gap-2.5 overflow-x-auto px-5 py-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:justify-center lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {cats.map((c) => {
              const Icon = ICONS[c.icon];
              const on = c.id === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pilih(c.id)}
                  className={`flex shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 ${
                    on ? "bg-gradient-orbit text-white shadow-lift" : "bg-white text-space-2 shadow-card ring-1 ring-rim hover:text-orbit-1"
                  }`}
                >
                  <Icon size={17} strokeWidth={2.1} aria-hidden="true" className={on ? "text-white" : "text-orbit-1"} />
                  {c.title}
                </button>
              );
            })}
          </ScrollRow>
        </div>

        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8">
          {/* Kartu maskot: ajakan bertanya langsung. */}
          <aside className="relative order-last flex flex-col items-center overflow-hidden rounded-[24px] bg-gradient-navy p-6 text-center shadow-lift lg:order-first lg:self-start lg:p-7">
            <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border-2 border-white/10" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-orbit-2/20 blur-2xl" />
            <svg viewBox="130 120 380 250" aria-hidden="true" className="relative h-28 w-40 overflow-visible drop-shadow-mascot motion-safe:animate-ob-float lg:h-36 lg:w-48">
              <MascotFigure ring="solid" lookX={2} lookY={1} />
            </svg>
            <h3 className="relative mt-4 text-xl font-bold text-white">{T.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-night-sub">{T.body}</p>
            <PillExternal href={whatsappLink("faq")} variant="sun" className="relative mt-5 h-11 w-full gap-2 text-sm">
              <MessageCircle size={17} aria-hidden="true" />
              {T.cta}
            </PillExternal>
          </aside>

          {/* Pertanyaan kategori terpilih */}
          <div>
            <div className="mb-4 flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-bold text-space-2 lg:text-xl">{cat.title}</h3>
              <span className="text-sm text-prose-dim">{FAQ_LIST.jumlah(cat.items.length)}</span>
            </div>
            <ul className="flex flex-col gap-3">
              {cat.items.map((item, i) => {
                const key = `${cat.id}-${i}`;
                const isOpen = open === key;
                const panelId = `${baseId}-${key}`;
                return (
                  <li
                    key={key}
                    className={`overflow-hidden rounded-[20px] border bg-white transition ${isOpen ? "border-orbit-2/40 shadow-lift" : "border-rim shadow-card hover:border-orbit-2/40"}`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : key)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left lg:px-6 lg:py-5"
                    >
                      <span className={`text-[15px] font-semibold leading-snug lg:text-base ${isOpen ? "text-orbit-1" : "text-space-2"}`}>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition duration-300 ${isOpen ? "rotate-45 bg-gradient-orbit text-white" : "bg-surface-blue text-orbit-1"}`}
                      >
                        <Plus size={17} strokeWidth={2.6} />
                      </span>
                    </button>
                    {/* Tinggi panel beranimasi lewat grid-rows 0fr -> 1fr. */}
                    <div id={panelId} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-[15px] leading-[1.7] text-prose lg:px-6 lg:text-base">{item.a}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
