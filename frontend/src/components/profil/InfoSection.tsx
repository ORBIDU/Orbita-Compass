import { useState, type ReactNode } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { EMPTY_VALUE, SECTIONS } from "@/content/profil";
import type { InfoSectionData } from "@/lib/profil";

/**
 * Satu bagian data diri: daftar label–nilai (hanya dibaca). Bagian rahasia disembunyikan dulu.
 * `trailing` (mis. tombol ubah data) ditaruh di samping kanan baris terakhir.
 */
export default function InfoSection({ section, trailing }: { section: InfoSectionData; trailing?: ReactNode }) {
  const [open, setOpen] = useState(!section.private);
  const bodyId = `${section.id}-isi`;
  return (
    <section aria-labelledby={section.id} className="flex flex-col gap-4 rounded-card border border-rim-soft bg-white p-4 shadow-card sm:px-6 sm:py-[22px]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 id={section.id} className="flex items-center gap-2.5 text-[17px] font-bold text-space-2">
            <span aria-hidden="true" className={`h-6 w-1.5 rounded-full ${section.accent}`} />
            {section.title}
          </h2>
          {section.private && (
            <span className="flex items-center gap-1.5 text-xs text-prose-dim">
              <Lock size={14} aria-hidden="true" className="shrink-0" />
              {SECTIONS.privateNote}
            </span>
          )}
        </div>
        {section.private && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={bodyId}
            onClick={() => setOpen((o) => !o)}
            className="flex h-[38px] shrink-0 items-center gap-1.5 rounded-[10px] border-[1.5px] border-rim bg-white px-3 text-[13px] font-semibold text-orbit-1 hover:bg-surface-sky"
          >
            {open ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
            {open ? SECTIONS.hide : SECTIONS.show}
          </button>
        )}
      </div>
      <div id={bodyId}>
        {open ? (
          <dl className="grid gap-2.5 sm:grid-cols-2">
            {section.rows.map((r, i) => {
              const tile = (
                <div className={`flex min-w-0 flex-1 flex-col gap-1 rounded-2xl border border-rim-faint bg-surface-soft/70 px-4 py-3 ${r.full ? "sm:col-span-2" : ""}`}>
                  <dt className="text-xs font-medium text-prose-dim">{r.label}</dt>
                  <dd className={`text-[15px] tabular-nums ${r.value ? "font-medium text-space-2" : "italic text-prose-dim"}`}>{r.value ?? section.emptyValue ?? EMPTY_VALUE}</dd>
                </div>
              );
              if (!trailing || i !== section.rows.length - 1) return <div key={r.label} className={`flex ${r.full ? "sm:col-span-2" : ""}`}>{tile}</div>;
              return (
                <div key={r.label} className="flex flex-col gap-2.5 sm:col-span-2 sm:flex-row sm:items-stretch">
                  {tile}
                  {trailing}
                </div>
              );
            })}
          </dl>
        ) : (
          <p className="rounded-xl bg-surface-soft px-4 py-3.5 text-[13px] text-prose">{SECTIONS.hiddenBody}</p>
        )}
      </div>
    </section>
  );
}
