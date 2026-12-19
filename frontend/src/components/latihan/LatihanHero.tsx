import { Link } from "react-router-dom";
import { ROUTES } from "@/config/navigation";
import { LATIHAN_HERO as T } from "@/content/latihanSoal";
import { useLayoutEffect, useRef } from "react";
import { usePauseOffscreen } from "@/lib/usePauseOffscreen";
import { Meteors, Starfield } from "@/components/landing/motion/Sky";
import { PillLink } from "@/components/landing/primitives";
import MascotFigure from "@/components/mascot/MascotFigure";
import { IkonMelayang, SimbolLatar } from "./Hiasan";
import topi from "@/assets/latihan/topi.webp";
import pensil from "@/assets/latihan/pensil.webp";
import kaca from "@/assets/latihan/kaca.webp";
import bohlam from "@/assets/latihan/bohlam.webp";
import buku from "@/assets/latihan/buku.webp";
import jam from "@/assets/latihan/jam.webp";
import kalkulator from "@/assets/latihan/kalkulator.webp";
import tabung from "@/assets/latihan/tabung.webp";

interface LatihanHeroProps {
  loggedIn: boolean;
  /** Tujuan tombol utama: dashboard latihan, atau Daftar untuk tamu. */
  to: string;
  /** Untuk tamu: halaman yang dibuka setelah daftar/masuk. */
  state?: { from: string };
}

/**
 * Hero Latihan Soal bertema langit malam (sama dengan beranda, Jurusan, dan Kampus):
 * maskot besar di tengah, ikon 3D belajar yang keluar dari tengah planet
 * lalu melayang, simbol matematika samar, lalu judul dan tombol ke dashboard.
 */
export default function LatihanHero({ loggedIn, to, state }: LatihanHeroProps) {
  const ref = usePauseOffscreen<HTMLElement>();
  const planetRef = useRef<HTMLDivElement>(null);

  // Titik awal tiap ubin = tengah planet, supaya saat dibuka ubin terbang keluar dari sana.
  useLayoutEffect(() => {
    const planet = planetRef.current?.getBoundingClientRect();
    if (!planet || !ref.current) return;
    const cx = planet.left + planet.width / 2;
    const cy = planet.top + planet.height / 2;
    ref.current.querySelectorAll<HTMLElement>("[data-ubin]").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--dx", `${cx - (r.left + r.width / 2)}px`);
      el.style.setProperty("--dy", `${cy - (r.top + r.height / 2)}px`);
    });
  }, [ref]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-eksplor-malam">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Starfield count={60} seed={33} maxTop={70} />
        <Meteors
          meteors={[
            { left: 18, top: -6, duration: 10, delay: -3, length: 180 },
            { left: 64, top: -8, duration: 13, delay: -8, length: 220 },
            { left: 96, top: 10, duration: 15, delay: -1, length: 160 },
          ]}
          angle={-50}
        />
        <SimbolLatar
          className="text-night-light/[0.12]"
          posisi={[[6, 30], [14, 72], [24, 12], [34, 58], [72, 16], [80, 52], [90, 30], [62, 80], [4, 88], [94, 78]]}
        />
        {/* Cahaya biru di belakang maskot. */}
        <div className="absolute left-1/2 top-[30%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orbit-2/30 blur-[90px] motion-safe:animate-ob-denyut lg:h-[520px] lg:w-[520px]" />
      </div>

      {/* Ikon 3D melayang di sekitar maskot. Sebagian disembunyikan di HP supaya tidak sesak. */}
      <IkonMelayang src={topi} className="left-[5%] top-[5%] h-12 w-12 sm:left-[12%] sm:top-[14%] sm:h-16 sm:w-16 lg:h-24 lg:w-24" delay="-1s" rot={-12} keluar={0} />
      <IkonMelayang src={pensil} className="left-[30%] top-[5%] hidden h-16 w-16 sm:block lg:h-20 lg:w-20" delay="-3s" rot={14} keluar={1} />
      <IkonMelayang src={kaca} className="right-[28%] top-[6%] hidden h-14 w-14 sm:block lg:h-20 lg:w-20" delay="-2s" rot={-6} keluar={2} />
      <IkonMelayang src={bohlam} className="right-[5%] top-[5%] h-12 w-12 sm:right-[12%] sm:top-[14%] sm:h-16 sm:w-16 lg:h-24 lg:w-24" delay="-4s" rot={12} keluar={3} />
      <IkonMelayang src={buku} className="left-[3%] top-[44%] hidden h-16 w-16 md:block lg:left-[8%] lg:h-24 lg:w-24" delay="-2.5s" rot={6} keluar={4} />
      <IkonMelayang src={jam} className="right-[3%] top-[42%] hidden h-16 w-16 md:block lg:right-[8%] lg:h-24 lg:w-24" delay="-0.5s" rot={-10} keluar={5} />
      <IkonMelayang src={kalkulator} className="left-[16%] top-[64%] hidden h-14 w-14 lg:block lg:h-20 lg:w-20" delay="-3.5s" rot={-6} keluar={6} />
      <IkonMelayang src={tabung} className="right-[16%] top-[64%] hidden h-14 w-14 lg:block lg:h-20 lg:w-20" delay="-1.5s" rot={16} keluar={7} />

      <div className="relative mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 pb-20 pt-10 text-center sm:px-8 lg:pb-28 lg:pt-14">
        {/* Maskot di tengah. */}
        <div ref={planetRef} aria-hidden="true" className="relative h-[190px] w-[300px] sm:h-[230px] sm:w-[380px] lg:h-[270px] lg:w-[460px]">
          <svg viewBox="130 120 380 250" className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 overflow-visible">
            <MascotFigure ring="solid" mouth="lebar" />
          </svg>
        </div>

        <p className="mt-6 text-sm font-semibold text-night-sub motion-safe:animate-ob-muncul lg:text-base">{T.kicker}</p>
        <h1 className="mt-2 text-balance text-[40px] font-bold leading-[1.05] tracking-[-1px] text-white motion-safe:animate-ob-muncul sm:text-[56px] lg:text-[72px]">
          <span className="block">{T.titleTop}</span>
          <span className="block bg-gradient-sun-x bg-clip-text pb-1 text-transparent">{T.titleAccent}</span>
        </h1>
        <p className="mt-4 max-w-[600px] text-[15px] leading-relaxed text-night-sub sm:text-base lg:text-lg">{T.subtitle}</p>

        <PillLink to={to} state={state} variant="sun" className="mt-8 h-[54px] w-full max-w-[360px] sm:w-auto lg:px-8">
          {loggedIn ? T.ctaLoggedIn : T.ctaGuest}
        </PillLink>
        {!loggedIn && (
          <p className="mt-4 text-sm text-night-sub">
            {T.masukPrefix}{" "}
            <Link to={ROUTES.masuk} state={state} className="font-semibold text-white underline-offset-4 hover:underline">
              {T.masuk}
            </Link>
          </p>
        )}
      </div>

      {/* Tepi bawah melengkung ke section putih berikutnya. */}
      <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-[40px] w-full lg:h-[70px]">
        <path d="M0,80 C360,10 1080,10 1440,80 Z" className="fill-white" />
      </svg>
    </section>
  );
}
