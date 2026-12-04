import type { ReactNode } from "react";

interface AdminPageProps {
  /** Judul halaman (h1). Kosong = halaman punya h1 sendiri (mis. di hero). */
  title?: string;
  subtitle?: string;
  /** Tombol/ringkasan di kanan judul. */
  aside?: ReactNode;
  children: ReactNode;
}

/** Wadah halaman portal Admin: lebar dan jarak sama dengan Dashboard siswa. */
export default function AdminPage({ title, subtitle, aside, children }: AdminPageProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-surface-soft">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-4 pb-8 pt-4 sm:px-6 lg:gap-6 lg:px-10 lg:pb-12 lg:pt-8">
        {title && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-space-2 lg:text-[28px]">{title}</h1>
              {subtitle && <p className="mt-1 max-w-[680px] text-sm leading-relaxed text-prose">{subtitle}</p>}
            </div>
            {aside && <div className="shrink-0">{aside}</div>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
