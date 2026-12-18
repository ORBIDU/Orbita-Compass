import { Link, NavLink } from "react-router-dom";
import { ArrowRight, BookOpen, Globe2, GraduationCap, Landmark, Sparkles, type LucideIcon } from "lucide-react";
import type { KampusStats } from "@/types/kampus";
import { EKSPLOR_HERO, angka } from "@/content/kampus";
import { JURUSAN_LIST } from "@/content/jurusan";
import { ROUTES } from "@/config/navigation";
import { useAuth } from "@/context/AuthContext";
import { isPublicAccount } from "@/lib/account";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import { useCountUp } from "@/lib/useCountUp";
import { Meteors } from "@/components/landing/motion/Sky";
import MascotFigure from "@/components/mascot/MascotFigure";
import HeroArt, { Moon } from "./HeroArt";
import SkyLife, { OrbitSystem } from "./SkyLife";
import penjelajah from "@/assets/publik/jurusan/jurusan-penjelajah.webp";

export type EksplorMode = "jurusan" | "kampus";

interface EksplorHeroProps {
  mode: EksplorMode;
  /** null selama data kampus dimuat. */
  stats: KampusStats | null;
}

/** Tombol pindah antara /jurusan dan /kampus, di atas angka ringkas. */
function ModeTabs({ mode }: { mode: EksplorMode }) {
  const T = EKSPLOR_HERO.tabs;
  const tab = (active: boolean) =>
    `flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-2 text-[13px] font-bold transition sm:h-12 sm:flex-none sm:px-7 sm:text-[15px] ${
      active ? "bg-white text-orbit-1 shadow-lift" : "text-white/85 hover:bg-white/10 hover:text-white"
    }`;
  return (
    <nav aria-label={T.label} className="flex w-full max-w-[440px] gap-1 rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur-md sm:w-auto">
      <NavLink to={ROUTES.jurusan} end className={() => tab(mode === "jurusan")} aria-current={mode === "jurusan" ? "page" : undefined}>
        <GraduationCap size={18} aria-hidden="true" className="shrink-0" />
        {T.jurusan}
      </NavLink>
      <NavLink to={ROUTES.kampus} end className={() => tab(mode === "kampus")} aria-current={mode === "kampus" ? "page" : undefined}>
        <Landmark size={18} aria-hidden="true" className="shrink-0" />
        {T.kampus}
      </NavLink>
    </nav>
  );
}

/** Angka ringkas di atas kaca gelap: angka besar putih, keterangan kecil. */
function Stat({ icon: Icon, value, label }: { icon: LucideIcon; value: number | null; label: string }) {
  const counted = useCountUp(value);
  return (
    <div className="flex flex-col items-center gap-1 px-2 py-3 text-center sm:flex-row sm:gap-3 sm:px-5 sm:py-4 sm:text-left">
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-orbit text-white shadow-chip sm:h-11 sm:w-11">
        <Icon size={19} strokeWidth={2.2} />
      </span>
      <span className="flex min-w-0 flex-col">
        {value === null ? (
          <span className="mx-auto h-6 w-14 animate-pulse rounded-md bg-white/20 sm:mx-0" />
        ) : (
          <span className="text-lg font-bold leading-tight tabular-nums text-white sm:text-2xl">{angka(counted ?? 0)}</span>
        )}
        <span className="text-[11px] leading-snug text-white/75 sm:text-[13px]">{label}</span>
      </span>
    </div>
  );
}

/**
 * Hero Eksplor Jurusan dan Eksplor Kampus: langit malam berbintang dengan bulan,
 * ilustrasi bukit dan pohon dari desain (HeroArt versi malam), maskot di tengah
 * orbit, dan anak yang memandang bulan di pojok kiri bawah.
 * Isi rata tengah: judul, pilihan Telusuri Jurusan/Kampus, angka ringkas, lalu
 * ajakan SNBP/Compass. Kolom cari ada di section daftar di bawah hero.
 */
export default function EksplorHero({ mode, stats }: EksplorHeroProps) {
  const ref = usePauseOffscreen<HTMLElement>();
  const { user } = useAuth();
  const T = EKSPLOR_HERO[mode];
  const L = JURUSAN_LIST;

  // Halaman ini wajib login (RequireMember). Akun daftar mandiri belum punya Compass,
  // jadi diajak ke Rasionalisasi SNBP. Guru/admin ke portalnya masing-masing.
  const ajakan = isPublicAccount(user)
    ? { text: L.snbpText, cta: L.snbpCta, to: ROUTES.persiapanSnbp }
    : { text: L.compassText, cta: L.compassCta, to: user?.role === "STUDENT" ? ROUTES.compass : ROUTES.portal };

  const S = EKSPLOR_HERO.stats;
  const cards = [
    { icon: Landmark, value: stats?.kampus ?? null, label: S.kampus },
    { icon: BookOpen, value: stats?.prodi ?? null, label: S.prodi },
    // Negara luar negeri ditambah Indonesia.
    { icon: Globe2, value: stats ? stats.negara + 1 : null, label: S.negara },
  ];

  return (
    <section ref={ref} className="relative overflow-hidden bg-eksplor-malam">
      <SkyLife />
      <Meteors
        meteors={[
          { left: 22, top: -8, duration: 9, delay: -2, length: 180 },
          { left: 70, top: -6, duration: 12, delay: -7, length: 220 },
          { left: 95, top: -4, duration: 15, delay: -11, length: 160 },
        ]}
        angle={-50}
      />
      {/* Ilustrasi desain menempel di bawah. HP: dilebarkan supaya bukit dan pohon tetap terlihat besar. */}
      <HeroArt malam bulan="luar" className="bottom-0 left-1/2 w-[230%] -translate-x-[58%] sm:w-[150%] sm:-translate-x-1/2 lg:w-full" />
      {/* Bulan di pojok kanan atas, arah yang ditunjuk siswa di kiri bawah. */}
      <Moon className="absolute -right-10 -top-12 w-[200px] sm:-right-6 sm:w-[260px] lg:right-[2%] lg:-top-14 lg:w-[340px]" />
      {/* Siswa setengah badan (tampak belakang) menunjuk ke langit, terpotong tepi bawah hero. Disembunyikan di HP. */}
      <img
        src={penjelajah}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 hidden h-auto w-[240px] translate-y-[14%] select-none drop-shadow-[0_0_24px_rgba(91,155,230,0.35)] md:block lg:w-[250px] xl:w-[270px]"
      />
      {/* Kabut navy tipis di tengah supaya teks putih tetap terbaca di atas awan dan pohon. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_38%,rgba(16,26,51,0.45),transparent_75%)]" />

      {/* Maskot di tengah cincin orbit, dikelilingi bulan kecil dan satelit (layar lebar). */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[3%] top-10 hidden h-[150px] w-[320px] xl:block">
        <OrbitSystem planet={false} className="inset-0 h-full w-full" />
        <svg viewBox="130 120 380 250" className="absolute left-1/2 top-1/2 h-[92px] w-[140px] -translate-x-1/2 -translate-y-1/2 overflow-visible motion-safe:animate-ob-float">
          <MascotFigure ring="solid" animated={false} mouth="lebar" />
        </svg>
        <span className="absolute -top-3 left-4 whitespace-nowrap rounded-2xl rounded-bl-sm bg-white px-3 py-1.5 text-xs font-semibold text-space-2 shadow-card">
          {EKSPLOR_HERO.bubble[mode]}
        </span>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center px-5 pb-[120px] pt-12 text-center sm:px-8 sm:pb-[150px] sm:pt-14 lg:px-12 lg:pb-[170px] lg:pt-16">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white/90 backdrop-blur-sm motion-safe:animate-ob-muncul">
          <Sparkles size={13} aria-hidden="true" className="text-sun-2" />
          {EKSPLOR_HERO.eyebrow}
        </span>
        <h1 className="mt-4 text-[38px] font-bold leading-[1.05] tracking-[-0.8px] text-white [text-shadow:0_2px_16px_rgba(16,26,51,0.4)] motion-safe:animate-ob-muncul sm:text-[52px] lg:text-[64px]">
          {T.titleTop}{" "}
          <span className="inline-block bg-gradient-sun bg-clip-text pr-2 font-accent text-[1.2em] font-normal leading-none text-transparent">{T.titleAccent}</span>
        </h1>
        <p className="mt-4 max-w-[620px] text-[15px] leading-relaxed text-white/90 [text-shadow:0_1px_8px_rgba(16,26,51,0.5)] sm:text-base lg:text-lg">{T.subtitle}</p>

        <div className="mt-7 flex w-full justify-center lg:mt-9">
          <ModeTabs mode={mode} />
        </div>

        <div className="mt-5 grid w-full max-w-[860px] grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-space-1/40 shadow-lift backdrop-blur-md lg:mt-6">
          {cards.map((c) => (
            <Stat key={c.label} {...c} />
          ))}
        </div>

        <Link
          to={ajakan.to}
          className="group mt-5 flex w-full flex-col items-stretch gap-2.5 rounded-2xl bg-white/95 p-2.5 text-center text-[13px] font-medium text-space-2 shadow-lift transition hover:bg-white sm:inline-flex sm:w-auto sm:max-w-full sm:flex-row sm:items-center sm:gap-3 sm:rounded-full sm:py-1.5 sm:pl-5 sm:pr-1.5 sm:text-left sm:text-sm"
        >
          <span className="min-w-0 flex-1 leading-snug">{ajakan.text}</span>
          <span className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-gradient-sun px-4 text-[13px] font-bold text-white sm:h-9">
            {ajakan.cta}
            <ArrowRight size={15} aria-hidden="true" className="transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </section>
  );
}
