import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { CONTOH_TAMPILAN } from "@/content/common";
import Reveal from "@/components/landing/motion/Reveal";

// Bahan bersama untuk section "fitur dengan contoh tampilan" (Latihan Soal,
// Kemitraan Sekolah, Tentang Kami): kartu putih contoh UI berlabel "Contoh tampilan"
// dan satu baris fitur (teks di satu sisi, contoh di sisi lain).

/** Label kecil di pojok setiap contoh tampilan, supaya tidak dikira data sungguhan. */
export function LabelContoh() {
  return <span className="shrink-0 whitespace-nowrap rounded-full bg-surface-soft px-2.5 py-1 text-[11px] font-semibold text-prose-dim">{CONTOH_TAMPILAN}</span>;
}

/** Kartu putih tempat contoh tampilan. */
export function KartuContoh({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`relative w-full max-w-[460px] rounded-3xl bg-white p-5 shadow-lift ring-1 ring-rim-soft sm:p-6 ${className}`}>{children}</div>;
}

/** Judul kecil kartu contoh dengan label "Contoh tampilan" di kanan. */
export function KepalaContoh({ title }: { title: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-sm font-semibold text-orbit-1">{title}</span>
      <LabelContoh />
    </div>
  );
}

/**
 * Kelas untuk isi contoh tampilan yang bergerak saat baris fitur terlihat:
 * batang progres terisi dari kiri, baris daftar muncul berurutan (pakai animationDelay).
 */
export const ISI_SAAT_TAMPIL = "origin-left motion-safe:group-data-[shown]/tampil:animate-ob-isi";
export const MUNCUL_SAAT_TAMPIL = "motion-safe:opacity-0 motion-safe:group-data-[shown]/tampil:animate-ob-muncul";

/** Satu baris fitur: teks di satu sisi, contoh tampilan di sisi lain (bergantian di laptop). */
export function BarisFitur({
  icon: Icon,
  kicker,
  titleAccent,
  title,
  body,
  balik,
  children,
}: {
  icon: LucideIcon;
  kicker: string;
  titleAccent: string;
  title: string;
  body: string;
  balik?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className={balik ? "lg:order-2" : undefined}>
        <span className="inline-flex items-center gap-2 rounded-full bg-cloud px-3.5 py-1.5 text-sm font-semibold text-orbit-1">
          <Icon size={16} aria-hidden="true" />
          {kicker}
        </span>
        <h3 className="mt-4 text-balance text-[26px] font-bold leading-tight text-space-2 sm:text-[32px] lg:text-[38px]">
          <span className="bg-gradient-orbit bg-clip-text text-transparent">{titleAccent}</span> {title}
        </h3>
        <p className="mt-4 max-w-[480px] text-base leading-relaxed text-prose">{body}</p>
      </Reveal>
      <Reveal delay={120} className={`group/tampil relative flex justify-center ${balik ? "lg:order-1 lg:justify-start" : "lg:justify-end"}`}>
        {children}
      </Reveal>
    </div>
  );
}
