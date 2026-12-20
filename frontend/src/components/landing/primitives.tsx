import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";

// Potongan kecil yang dipakai berulang di beranda dan halaman publik.

/**
 * Lebar isi halaman publik. Desain docs/design/publik memakai hampir seluruh
 * lebar layar dengan margin tepi ±3,7% (64px di 1728px), maksimal 1600px.
 */
export const CONTAINER = "mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-[min(3.7vw,64px)]";

/** Jarak atas-bawah section beranda. */
export const SECTION_Y = "py-[72px] lg:py-[120px]";

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-balance text-[28px] font-bold leading-[1.2] tracking-[-0.5px] text-space-2 lg:text-[44px] lg:leading-[1.15] lg:tracking-[-0.8px] ${className}`}>
      {children}
    </h2>
  );
}

/** Label kecil biru + judul section + keterangan, rata tengah atau kiri. */
export function SectionHead({ kicker, title, subtitle, center = true }: { kicker: string; title: ReactNode; subtitle?: string; center?: boolean }) {
  return (
    <div className={`flex flex-col gap-3 ${center ? "mx-auto max-w-[760px] items-center text-center" : "items-start"}`}>
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-orbit-1 lg:text-sm">{kicker}</span>
      <H2>{title}</H2>
      {subtitle && <p className="text-base leading-[1.65] text-prose lg:text-lg">{subtitle}</p>}
    </div>
  );
}

// ─── Tombol berbentuk pil ─────────────────────────────────────────────────────

type PillVariant = "sun" | "blue" | "outline";

const PILL_VARIANT: Record<PillVariant, string> = {
  // CTA paling penting: gradient oranye
  sun: "bg-gradient-sun-x text-space-2 shadow-sun hover:brightness-105",
  // Aksi utama: biru
  blue: "bg-orbit-1 text-white hover:bg-orbit-1/90",
  outline: "border-[1.5px] border-rim-strong bg-white font-medium text-space-1 hover:bg-surface-soft",
};

export function pillClasses(variant: PillVariant, extra = "") {
  return `inline-flex items-center justify-center gap-2.5 rounded-full px-6 text-base font-semibold transition ${PILL_VARIANT[variant]} ${extra}`;
}

/** Tombol pil tidak memakai panah kanan (permintaan Maulana); panah bawah untuk gulir ke section. */
type PillIcon = "down" | "none";

function PillIconEl({ icon }: { icon: PillIcon }) {
  if (icon === "none") return null;
  return <ArrowDown size={19} strokeWidth={2.2} aria-hidden="true" />;
}

interface PillCommon {
  variant?: PillVariant;
  icon?: PillIcon;
  className?: string;
  children: ReactNode;
}

/**
 * Tombol pil yang berpindah halaman di dalam aplikasi. `state` diteruskan ke
 * halaman tujuan (mis. `{ from }` supaya setelah daftar langsung ke fitur yang dipilih).
 */
export function PillLink({ to, state, variant = "blue", icon = "none", className = "", children }: PillCommon & { to: string; state?: unknown }) {
  return (
    <Link to={to} state={state} className={pillClasses(variant, className)}>
      {children}
      <PillIconEl icon={icon} />
    </Link>
  );
}

/** Tombol pil ke situs luar (mis. WhatsApp Berlangganan), dibuka di tab baru. */
export function PillExternal({ href, variant = "blue", icon = "none", className = "", children }: PillCommon & { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={pillClasses(variant, className)}>
      {children}
      <PillIconEl icon={icon} />
    </a>
  );
}

/** Tombol pil untuk aksi (scroll, dll.). */
export function PillButton({
  variant = "blue",
  icon = "none",
  className = "",
  children,
  ...props
}: PillCommon & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">) {
  return (
    <button type="button" className={pillClasses(variant, className)} {...props}>
      {children}
      <PillIconEl icon={icon} />
    </button>
  );
}

/** Link ke situs luar (WhatsApp, Instagram, dll.), selalu dibuka di tab baru. */
export function ExternalLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

/** Label kecil di atas judul section (mis. "Our Story", "Hubungi Kami"). */
export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-block rounded-full bg-sun-2/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-sun-1 ${className}`}>{children}</span>
  );
}

/**
 * Judul section gaya beranda: bagian depan tebal navy, lalu 1-3 kata aksen dengan
 * font Pecita bergradient oranye. Rata tengah.
 */
export function JudulAksen({ lead, accent, id, className = "" }: { lead: string; accent: string; id?: string; className?: string }) {
  return (
    <h2 id={id} className={`text-balance text-center text-[28px] font-bold leading-[1.15] tracking-[-0.6px] text-space-2 sm:text-[36px] lg:text-[46px] ${className}`}>
      {lead}{" "}
      <span className="inline-block bg-gradient-sun bg-clip-text pr-2 font-accent text-[1.25em] font-normal leading-none text-transparent">{accent}</span>
    </h2>
  );
}
