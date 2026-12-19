import type { ReactNode } from "react";
import { HelpCircle, Search, type LucideIcon } from "lucide-react";
import Reveal from "@/components/landing/motion/Reveal";
import MascotFigure, { type MascotEyes, type MascotMouth } from "@/components/mascot/MascotFigure";

// Roadmap bergaya situs belajar: jalur putus-putus yang meliuk dengan maskot di tiap
// langkah (ekspresinya berbeda-beda), tanpa nomor dan tanpa latar di belakang maskot.
// Dipakai di Latihan Soal dan Kemitraan Sekolah.

/** Ekspresi maskot di tiap langkah roadmap. */
export interface Ekspresi {
  mouth: MascotMouth;
  eyes: MascotEyes;
  lookX?: number;
  lookY?: number;
  tilt?: number;
  /** Tanda kecil di samping kepala: "?" untuk bingung, kaca pembesar untuk penasaran. */
  tanda?: "bingung" | "penasaran";
}

const TANDA = { bingung: HelpCircle, penasaran: Search };

/** Node roadmap: maskot dengan ekspresinya, tanpa latar dan tanpa nomor. */
function NodeMaskot({ ekspresi }: { ekspresi: Ekspresi }) {
  return (
    <div aria-hidden="true" className="relative h-[72px] w-[72px] shrink-0 lg:h-[128px] lg:w-[128px]">
      <svg viewBox="160 150 320 240" className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_10px_14px_rgba(9,101,250,0.25)]">
        <MascotFigure ring="solid" mouth={ekspresi.mouth} eyes={ekspresi.eyes} lookX={ekspresi.lookX} lookY={ekspresi.lookY} tilt={ekspresi.tilt} />
      </svg>
      {ekspresi.tanda && <TandaKepala ikon={TANDA[ekspresi.tanda]} />}
    </div>
  );
}

function TandaKepala({ ikon: Ikon }: { ikon: LucideIcon }) {
  return (
    <span className="absolute -left-2 -top-1 grid h-6 w-6 place-items-center rounded-full bg-white text-orbit-1 shadow-soft ring-1 ring-rim-soft motion-safe:animate-ob-doodle-goyang lg:h-8 lg:w-8">
      <Ikon className="h-3.5 w-3.5 lg:h-[18px] lg:w-[18px]" strokeWidth={2.5} />
    </span>
  );
}

/**
 * Satu langkah roadmap. HP/tablet: maskot di jalur kiri, teks lalu isi tambahan di
 * kanannya. Laptop: maskot di jalur tengah, teks dan isi tambahan (contoh tampilan
 * atau ikon 3D) di kiri-kanan, bergantian setiap langkah. `padat` mengurangi jarak
 * antarlangkah untuk isi tambahan yang kecil.
 */
export function Langkah({
  ekspresi,
  icon: Icon,
  kicker,
  titleAccent,
  title,
  body,
  balik,
  padat,
  children,
}: {
  ekspresi: Ekspresi;
  icon: LucideIcon;
  kicker: string;
  titleAccent: string;
  title: string;
  body: string;
  balik?: boolean;
  padat?: boolean;
  children: ReactNode;
}) {
  return (
    <li
      className={`relative grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 last:pb-0 sm:gap-x-6 lg:grid-cols-[minmax(0,1fr)_128px_minmax(0,1fr)] lg:items-center lg:gap-x-12 ${
        padat ? "gap-y-4 pb-12 lg:pb-16" : "gap-y-8 pb-20 lg:pb-28"
      }`}
    >
      {/* Tanpa efek memudar, supaya garis jalur tidak terlihat menembus maskot. */}
      <div className="relative z-10 col-start-1 row-start-1 flex justify-center lg:col-start-2">
        <NodeMaskot ekspresi={ekspresi} />
      </div>
      <Reveal className={`col-start-2 row-start-1 pt-2 lg:pt-0 ${balik ? "lg:col-start-3" : "lg:col-start-1"}`}>
        <span className="inline-flex items-center gap-2 rounded-full bg-cloud px-3.5 py-1.5 text-sm font-semibold text-orbit-1">
          <Icon size={16} aria-hidden="true" />
          {kicker}
        </span>
        <h3 className="mt-4 text-balance text-[26px] font-bold leading-tight text-space-2 sm:text-[32px] lg:text-[38px]">
          <span className="bg-gradient-orbit bg-clip-text text-transparent">{titleAccent}</span> {title}
        </h3>
        <p className="mt-4 max-w-[460px] text-base leading-relaxed text-prose">{body}</p>
      </Reveal>
      <Reveal
        delay={120}
        className={`relative z-10 col-span-2 col-start-1 row-start-2 flex justify-center sm:col-span-1 sm:col-start-2 sm:justify-start lg:row-start-1 ${balik ? "lg:col-start-1 lg:justify-end" : "lg:col-start-3 lg:justify-start"}`}
      >
        {children}
      </Reveal>
    </li>
  );
}

/** Jalur roadmap putus-putus yang meliuk, dari langkah pertama sampai terakhir. `id` harus unik per halaman. */
export function Jalur({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 1000"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-16 left-0 top-8 h-[calc(100%-6rem)] w-[72px] lg:left-1/2 lg:w-[128px] lg:-translate-x-1/2"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF7000" />
          <stop offset="0.5" stopColor="#0965FA" />
          <stop offset="1" stopColor="#00B2DD" />
        </linearGradient>
      </defs>
      <path
        d="M60 0 C112 110 8 220 60 333 S112 556 60 666 S8 890 60 1000"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="4"
        strokeDasharray="2 12"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="motion-safe:animate-ob-jalur"
      />
    </svg>
  );
}
