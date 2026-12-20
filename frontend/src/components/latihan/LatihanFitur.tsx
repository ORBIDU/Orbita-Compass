import { AlarmClock, BarChart3, BookOpenCheck, Check, Flag, Landmark, Sparkles, Target } from "lucide-react";
import { LATIHAN_FITUR as T } from "@/content/latihanSoal";
import { SNBP_RESULT } from "@/content/siapSnbp";
import type { SnbpCategory } from "@/types/snbp";
import Reveal from "@/components/landing/motion/Reveal";
import { CONTAINER } from "@/components/landing/primitives";
import { KartuContoh as Kartu, LabelContoh as Contoh } from "@/components/landing/ContohTampilan";
import { Jalur, Langkah } from "@/components/landing/RoadmapMaskot";

function ContohSoal() {
  const s = T.soal;
  return (
    <Kartu className="-rotate-1">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-orbit-1">
          {s.label} · {s.number}
        </span>
        <Contoh />
      </div>
      <p className="mt-3 text-[15px] font-medium leading-relaxed text-space-2">{s.question}</p>
      <ul className="mt-4 space-y-2">
        {s.options.map((o, i) => {
          const benar = i === s.answer;
          return (
            <li
              key={o}
              className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 text-sm ${benar ? "border-tint-green-fg bg-tint-green-bg font-semibold text-tint-green-fg" : "border-rim-soft text-prose"}`}
            >
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${benar ? "bg-tint-green-fg text-white" : "bg-surface-soft text-prose"}`}>
                {benar ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : String.fromCharCode(65 + i)}
              </span>
              {o}
            </li>
          );
        })}
      </ul>
      <div className="mt-4 rounded-2xl bg-cloud p-4">
        <p className="flex items-center gap-2 text-sm font-bold text-orbit-1">
          <BookOpenCheck size={16} aria-hidden="true" />
          {s.explanationLabel}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-space-1">{s.explanation}</p>
      </div>
      <span className="absolute -top-4 right-3 inline-flex rotate-6 items-center gap-1.5 rounded-2xl bg-tint-green-fg px-3 py-1.5 text-xs font-bold text-white shadow-lift sm:-right-6">
        <Check size={14} strokeWidth={3} aria-hidden="true" />
        {s.benar}
      </span>
    </Kartu>
  );
}

function ContohAnalisis() {
  const a = T.analisis;
  return (
    <Kartu className="rotate-1">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-space-2">{a.cardTitle}</span>
        <Contoh />
      </div>
      <div aria-hidden="true" className="mt-5 flex h-[170px] items-end gap-2 sm:gap-3">
        {a.bars.map((b) => {
          const lemah = b.value < a.weakBelow;
          return (
            <div key={b.subtes} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <span className={`text-[11px] font-bold ${lemah ? "text-sun-2" : "text-prose"}`}>{b.value}%</span>
              <span
                className={`w-full rounded-t-lg ${lemah ? "bg-gradient-sun" : "bg-gradient-orbit"} motion-safe:origin-bottom motion-safe:animate-ob-muncul`}
                style={{ height: `${b.value}%` }}
              />
              <span className="text-[11px] font-semibold text-prose-dim">{b.subtes}</span>
            </div>
          );
        })}
      </div>
      <p className="sr-only">{a.bars.map((b) => `${b.subtes} ${b.value}%`).join(", ")}</p>
      <p className="mt-4 flex items-center gap-2 rounded-xl bg-tint-amber-soft px-3 py-2.5 text-sm font-semibold text-tint-amber-fg">
        <Target size={16} aria-hidden="true" />
        {a.focus}
      </p>
    </Kartu>
  );
}

const STATUS_SOAL: ("dijawab" | "ragu" | "belum")[] = Array.from({ length: 20 }, (_, i) =>
  i === 4 || i === 9 ? "ragu" : i < 11 ? "dijawab" : "belum",
);
const STATUS_CLASS = {
  dijawab: "bg-orbit-1 text-white",
  ragu: "bg-sun-2 text-space-2",
  belum: "bg-surface-soft text-prose",
};

function ContohTryout() {
  const t = T.tryout;
  return (
    <Kartu className="-rotate-1">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-space-2">{t.cardTitle}</span>
        <Contoh />
      </div>
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-navy px-4 py-3 text-white">
        <span className="text-sm text-night-sub">{t.progress}</span>
        <span className="flex items-center gap-2 font-mono text-xl font-bold tabular-nums">
          <AlarmClock size={18} aria-hidden="true" className="text-sun-1" />
          {t.timer}
        </span>
      </div>
      <div aria-hidden="true" className="mt-4 grid grid-cols-5 gap-2">
        {STATUS_SOAL.map((st, i) => (
          <span key={i} className={`relative grid h-10 place-items-center rounded-lg text-sm font-semibold ${STATUS_CLASS[st]} ${i === 11 ? "ring-2 ring-orbit-1 ring-offset-2" : ""}`}>
            {i + 1}
            {st === "ragu" && <Flag size={10} className="absolute right-1 top-1" />}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-prose">
        {(Object.keys(STATUS_CLASS) as (keyof typeof STATUS_CLASS)[]).map((k) => (
          <span key={k} className="flex items-center gap-1.5">
            <span className={`h-3 w-3 rounded ${STATUS_CLASS[k]}`} />
            {t.legend[k]}
          </span>
        ))}
      </div>
    </Kartu>
  );
}

const KATEGORI: Record<SnbpCategory, { chip: string; bars: number; bar: string }> = {
  aman: { chip: "bg-tint-green-bg text-tint-green-fg", bars: 3, bar: "bg-tint-green-fg" },
  waspada: { chip: "bg-tint-amber-soft text-tint-amber-fg", bars: 2, bar: "bg-sun-2" },
  berisiko: { chip: "bg-alert-bg text-alert-fg", bars: 1, bar: "bg-alert-fg" },
};

function ContohSnbp() {
  const n = T.snbp;
  return (
    <Kartu className="rotate-1">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-space-2">{n.cardTitle}</span>
        <Contoh />
      </div>
      <ul className="mt-4 space-y-3">
        {n.rows.map((r) => {
          const k = KATEGORI[r.category];
          return (
            <li key={r.prodi} className="flex items-center gap-3 rounded-2xl border border-rim-soft p-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cloud text-orbit-1">
                <Landmark size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-space-2">{r.prodi}</span>
                <span className="block truncate text-xs text-prose-dim">{r.kampus}</span>
              </span>
              <span className="flex flex-col items-end gap-1">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${k.chip}`}>{SNBP_RESULT.category[r.category]}</span>
                <span aria-hidden="true" className="flex gap-0.5">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className={`h-1.5 w-5 rounded-full ${i < k.bars ? k.bar : "bg-surface-track"}`} />
                  ))}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </Kartu>
  );
}

/**
 * Section fitur berbentuk roadmap: judul dua warna, lalu empat langkah yang disambung
 * jalur putus-putus, masing-masing dengan maskot berekspresi beda dan contoh tampilan.
 */
export default function LatihanFitur({ brand }: { brand: string }) {
  return (
    <section className="relative py-16 lg:py-24">
      <div className={`${CONTAINER} relative`}>
        <Reveal className="mx-auto max-w-[760px] text-center">
          <h2 className="text-balance text-[30px] font-bold leading-tight text-space-2 sm:text-[38px] lg:text-[46px]">
            {T.titleTop} <span className="bg-gradient-sun-x bg-clip-text text-transparent">{brand}</span> {T.titleBottom}
          </h2>
          <p className="mt-3 text-base text-prose lg:text-lg">{T.subtitle}</p>
        </Reveal>
        <ol className="relative mx-auto mt-14 max-w-[1180px] lg:mt-20">
          <Jalur id="jalur-latihan" />
          <Langkah ekspresi={{ eyes: "normal", mouth: "gelombang", lookX: -8, lookY: -6, tilt: -8, tanda: "bingung" }} icon={Sparkles} {...T.soal}>
            <ContohSoal />
          </Langkah>
          <Langkah ekspresi={{ eyes: "normal", mouth: "o", lookX: -7, lookY: 4, tilt: -6 }} icon={BarChart3} {...T.analisis} balik>
            <ContohAnalisis />
          </Langkah>
          <Langkah ekspresi={{ eyes: "api", mouth: "buka", tilt: 6 }} icon={AlarmClock} {...T.tryout}>
            <ContohTryout />
          </Langkah>
          <Langkah ekspresi={{ eyes: "normal", mouth: "o", lookX: 8, lookY: -7, tilt: 8, tanda: "penasaran" }} icon={Landmark} {...T.snbp} balik>
            <ContohSnbp />
          </Langkah>
        </ol>
      </div>
    </section>
  );
}
