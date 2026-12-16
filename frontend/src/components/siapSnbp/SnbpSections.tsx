import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ChevronDown, Info, MessageCircleQuestion, PenLine, TrendingUp, Trophy, type LucideIcon } from "lucide-react";
import { SNBP_CONTOH, SNBP_FAKTOR, SNBP_FAQ, SNBP_LANGKAH, SNBP_MASALAH, type SnbpFaktorIcon } from "@/content/siapSnbpPublik";
import Reveal from "@/components/landing/motion/Reveal";
import { CONTAINER, H2, SECTION_Y } from "@/components/landing/primitives";
import ChoiceResultCard from "@/components/snbp/ChoiceResultCard";
import siswaBingung from "@/assets/publik/masalah-siswa.svg";

// Section landing Siap SNBP publik (SPEK_SISWA bagian 12). Teks di content/siapSnbpPublik.ts.

/** Label kecil + judul section, rata tengah atau kiri. */
function SectionHead({ kicker, title, subtitle, center = true }: { kicker: string; title: ReactNode; subtitle?: string; center?: boolean }) {
  return (
    <div className={`flex flex-col gap-3 ${center ? "mx-auto max-w-[760px] items-center text-center" : "items-start"}`}>
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-orbit-1 lg:text-sm">{kicker}</span>
      <H2>{title}</H2>
      {subtitle && <p className="text-base leading-[1.65] text-prose lg:text-lg">{subtitle}</p>}
    </div>
  );
}

// ─── Kenapa perlu rasionalisasi ──────────────────────────────────────────────

export function MasalahSection() {
  const T = SNBP_MASALAH;
  return (
    <section className={`bg-masalah-glow ${SECTION_Y}`}>
      <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}>
        <img src={siswaBingung} alt={T.imageAlt} className="mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:order-none lg:max-w-[480px]" />
        <div className="flex flex-col gap-6">
          <SectionHead kicker={T.kicker} title={T.title} center={false} />
          <ul className="flex flex-col gap-3">
            {T.questions.map((q, i) => (
              <Reveal as="li" key={q} delay={i * 120} className={`flex items-start gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-card ring-1 ring-rim-soft sm:max-w-[520px] ${i === 1 ? "sm:ml-10" : ""}`}>
                <MessageCircleQuestion size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-sun-1" />
                <span className="text-[15px] font-medium leading-[1.55] text-space-1 lg:text-base">{q}</span>
              </Reveal>
            ))}
          </ul>
          <p className="max-w-[560px] text-base leading-[1.65] text-prose lg:text-lg">{T.answer}</p>
        </div>
      </div>
    </section>
  );
}

// ─── Yang diperhatikan ───────────────────────────────────────────────────────

const FAKTOR_ICON: Record<SnbpFaktorIcon, LucideIcon> = {
  rapor: TrendingUp,
  mapel: BookOpen,
  prestasi: Trophy,
  tka: PenLine,
};

export function FaktorSection() {
  const T = SNBP_FAKTOR;
  return (
    <section className={`bg-white ${SECTION_Y}`}>
      <div className={CONTAINER}>
        <SectionHead kicker={T.kicker} title={T.title} subtitle={T.subtitle} />
        <ul className="mx-auto mt-10 grid max-w-[1200px] gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {T.items.map((item, i) => {
            const Icon = FAKTOR_ICON[item.icon];
            return (
              <Reveal as="li" key={item.title} delay={i * 100} className="flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-card ring-1 ring-rim-soft">
                <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-orbit text-white">
                  <Icon size={24} />
                </span>
                <h3 className="text-lg font-semibold leading-snug text-space-1">{item.title}</h3>
                <p className="text-[15px] leading-[1.6] text-prose">{item.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// ─── Caranya ─────────────────────────────────────────────────────────────────

export function LangkahSection() {
  const T = SNBP_LANGKAH;
  return (
    <section id="caranya" className={`scroll-mt-16 bg-surface-soft lg:scroll-mt-20 ${SECTION_Y}`}>
      <div className={CONTAINER}>
        <SectionHead kicker={T.kicker} title={T.title} />
        <ol className="relative mx-auto mt-10 grid max-w-[1100px] gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {/* Garis penghubung: tegak di HP, mendatar di desktop. */}
          <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-1 rounded-full bg-gradient-orbit lg:hidden" />
          <span aria-hidden="true" className="absolute left-[16.6%] right-[16.6%] top-6 hidden h-1 rounded-full bg-gradient-orbit-x lg:block" />
          {T.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 140} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
              <span
                aria-hidden="true"
                className={`relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-lg font-bold ring-4 ring-surface-soft ${
                  i === T.steps.length - 1 ? "bg-gradient-sun text-space-2" : "bg-gradient-orbit text-white"
                }`}
              >
                {i + 1}
              </span>
              <div className="flex flex-col gap-1.5 pt-2 lg:max-w-[300px] lg:pt-0">
                <h3 className="text-lg font-semibold text-space-1 lg:text-xl">{step.title}</h3>
                <p className="text-[15px] leading-[1.6] text-prose">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ─── Contoh hasil ────────────────────────────────────────────────────────────

export function ContohSection() {
  const T = SNBP_CONTOH;
  return (
    <section id="contoh" className={`scroll-mt-16 bg-compass-soft lg:scroll-mt-20 ${SECTION_Y}`}>
      <div className={CONTAINER}>
        <SectionHead kicker={T.kicker} title={T.title} subtitle={T.subtitle} />
        <div className="mx-auto mt-10 flex max-w-[1000px] flex-col gap-4 lg:mt-12 lg:gap-5">
          <p className="flex items-center gap-2 self-center rounded-full bg-white/80 px-4 py-2 text-[13px] font-semibold text-prose ring-1 ring-rim-soft">
            <Info size={16} aria-hidden="true" className="shrink-0 text-orbit-1" />
            {T.sampleNote}
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
            {T.choices.map((c, i) => (
              <Reveal key={c.majorId} delay={i * 120} className="grid">
                <ChoiceResultCard choice={c} index={i} heading="h3" />
              </Reveal>
            ))}
          </div>
          <div className="flex flex-col gap-2 rounded-card border border-rim-soft bg-white p-4 sm:p-6">
            <h3 className="text-[17px] font-bold text-space-2">{T.strategyTitle}</h3>
            <p className="text-sm leading-relaxed text-space-1">{T.strategy}</p>
          </div>
          <p className="text-center text-sm leading-[1.6] text-prose">{T.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ singkat ─────────────────────────────────────────────────────────────

export function FaqSection() {
  const T = SNBP_FAQ;
  return (
    <section id="faq-snbp" className={`scroll-mt-16 bg-white lg:scroll-mt-20 ${SECTION_Y}`}>
      <div className={`${CONTAINER} max-w-[920px]`}>
        <SectionHead kicker={T.kicker} title={T.title} />
        <div className="mt-10 flex flex-col gap-3 lg:mt-12">
          {T.items.map((item, i) => (
            <details key={item.q} open={i === 0} className="group rounded-2xl bg-white shadow-card ring-1 ring-rim-soft open:ring-orbit-1/30">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-[15px] font-semibold text-space-1 marker:hidden lg:text-base [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-orbit-1 transition-transform group-open:rotate-180" />
              </summary>
              <div className="flex flex-col items-start gap-3 px-5 pb-5 text-[15px] leading-[1.65] text-prose">
                <p>{item.a}</p>
                {item.link && (
                  <Link to={item.link.to} className="inline-flex items-center gap-1.5 font-semibold text-orbit-1 hover:underline">
                    {item.link.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
