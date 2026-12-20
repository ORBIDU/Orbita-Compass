import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import MascotFigure from "@/components/mascot/MascotFigure";
import { UI } from "@/content/common";

export interface Crumb {
  label: string;
  /** Kosong = bukan tautan (mis. nama bagian). */
  to?: string;
}

/**
 * Kepala halaman portal bergaya navy: breadcrumb, judul, keterangan, isi tambahan
 * (catatan atau chip) dan maskot di kanan (laptop). Dipakai Profil, Siap SNBP,
 * Siap Ujian, dan Prestasi.
 */
export default function PortalHero({ crumbs, title, description, children }: { crumbs: Crumb[]; title: string; description: string; children?: ReactNode }) {
  return (
    <div className="on-dark relative isolate flex flex-col gap-4 overflow-hidden rounded-card-lg bg-portal-hero-sm p-5 text-white sm:p-7 lg:flex-row lg:items-center lg:bg-portal-hero">
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border-2 border-white/10" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-56 w-56 rounded-full bg-orbit-2/20 blur-3xl" />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 lg:gap-2">
        <nav aria-label={UI.breadcrumb} className="hidden items-center gap-2 text-[13px] text-night-sub lg:flex">
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              {c.to ? (
                <Link to={c.to} className="rounded hover:text-white hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span>{c.label}</span>
              )}
              <ChevronRight size={12} strokeWidth={2.4} aria-hidden="true" className="text-night-text" />
            </span>
          ))}
          <span aria-current="page" className="font-semibold text-white">
            {title}
          </span>
        </nav>
        <h1 className="text-2xl font-bold leading-tight lg:text-[30px] lg:tracking-[-0.5px]">{title}</h1>
        <p className="max-w-[760px] text-sm leading-relaxed text-night-sub lg:text-[15px]">{description}</p>
        {children && <div className="mt-2">{children}</div>}
      </div>
      <svg viewBox="130 120 380 250" aria-hidden="true" className="hidden h-32 w-44 shrink-0 overflow-visible drop-shadow-mascot motion-safe:animate-ob-float lg:block">
        <MascotFigure ring="solid" lookX={-3} lookY={1} />
      </svg>
    </div>
  );
}

/** Catatan kaca di dalam PortalHero (ikon + teks), mis. sumber data. */
export function HeroNote({ icon, children, aside }: { icon: ReactNode; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-white/[0.08] px-4 py-3 ring-1 ring-white/10 sm:flex-row sm:items-center sm:gap-3.5">
      <div className="flex flex-1 gap-3">
        <span aria-hidden="true" className="mt-0.5 shrink-0 text-sun-2 sm:mt-0">
          {icon}
        </span>
        <p className="text-[13px] leading-normal text-night-light">{children}</p>
      </div>
      {aside && <span className="shrink-0 pl-8 text-xs text-night-text sm:pl-0">{aside}</span>}
    </div>
  );
}
