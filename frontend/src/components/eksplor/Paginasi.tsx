import { ChevronLeft, ChevronRight } from "lucide-react";

/** Nomor halaman yang ditampilkan: awal, akhir, dan sekitar halaman aktif; celah jadi "…". */
function nomorTampil(aktif: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, aktif - 1, aktif, aktif + 1].filter((n) => n >= 1 && n <= total));
  const urut = [...set].sort((a, b) => a - b);
  const hasil: (number | "…")[] = [];
  urut.forEach((n, i) => {
    if (i > 0 && n - urut[i - 1] > 1) hasil.push("…");
    hasil.push(n);
  });
  return hasil;
}

/**
 * Navigasi halaman sederhana: tombol sebelumnya/berikutnya dan nomor halaman.
 * Tidak tampil kalau cuma ada satu halaman.
 */
export default function Paginasi({
  halaman,
  total,
  onChange,
  label,
  sebelumnya,
  berikutnya,
  keHalaman,
}: {
  halaman: number;
  total: number;
  onChange: (h: number) => void;
  label: string;
  sebelumnya: string;
  berikutnya: string;
  keHalaman: (h: number) => string;
}) {
  if (total <= 1) return null;
  const tombol = "grid h-10 min-w-10 place-items-center rounded-xl px-3 text-sm font-semibold transition";
  return (
    <nav aria-label={label} className="flex items-center justify-center gap-1.5 sm:gap-2">
      <button
        type="button"
        onClick={() => onChange(halaman - 1)}
        disabled={halaman <= 1}
        aria-label={sebelumnya}
        className={`${tombol} bg-white text-space-2 shadow-card hover:text-orbit-1 disabled:pointer-events-none disabled:opacity-40`}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      {nomorTampil(halaman, total).map((n, i) =>
        n === "…" ? (
          <span key={`c${i}`} aria-hidden="true" className="px-1 text-sm text-prose-dim">
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            aria-label={keHalaman(n)}
            aria-current={n === halaman ? "page" : undefined}
            className={`${tombol} ${n === halaman ? "bg-gradient-orbit text-white shadow-lift" : "bg-white text-space-2 shadow-card hover:text-orbit-1"}`}
          >
            {n}
          </button>
        ),
      )}
      <button
        type="button"
        onClick={() => onChange(halaman + 1)}
        disabled={halaman >= total}
        aria-label={berikutnya}
        className={`${tombol} bg-white text-space-2 shadow-card hover:text-orbit-1 disabled:pointer-events-none disabled:opacity-40`}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </nav>
  );
}
