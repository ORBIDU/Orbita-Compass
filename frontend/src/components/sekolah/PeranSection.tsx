import { useId, useState } from "react";
import { Check } from "lucide-react";
import { SEKOLAH_PERAN as P } from "@/content/untukSekolah";
import { whatsappLink } from "@/config/brand";
import { CONTAINER, ExternalLink, SectionHead } from "@/components/landing/primitives";
import Reveal from "@/components/landing/motion/Reveal";
import { StarShape } from "@/components/landing/motion/Sky";
import { IkonMelayang } from "@/components/latihan/Hiasan";
import DoodleLatar from "@/components/landing/DoodleLatar";
import avatarSiswa from "@/assets/publik/sekolah/avatar-siswa.svg";
import avatarGuru from "@/assets/publik/sekolah/avatar-guru.svg";
import avatarWali from "@/assets/publik/sekolah/avatar-wali.svg";
import topi from "@/assets/latihan/topi.webp";
import bohlam from "@/assets/latihan/bohlam.webp";
import kaca from "@/assets/latihan/kaca.webp";
import buku from "@/assets/latihan/buku.webp";
import pensil from "@/assets/latihan/pensil.webp";
import jam from "@/assets/latihan/jam.webp";

const AVATAR = { siswa: avatarSiswa, guru: avatarGuru, wali: avatarWali } as const;

/** Dua ikon 3D yang melayang di sekitar avatar tiap peran. */
const HIASAN = { siswa: [topi, bohlam], guru: [kaca, buku], wali: [pensil, jam] } as const;

/** Lama satu peran tampil sebelum berganti otomatis (ms). */
const LAMA = 7000;

/** Warna lingkaran di belakang avatar, mengikuti nada tiap kartu. */
const LATAR = { green: "from-tint-green-bg to-cloud", orange: "from-tint-orange-bg to-tint-amber-soft" } as const;

/**
 * "Untuk siapa": tombol peran (Siswa, Guru BK, Wali Kelas). Peran berganti sendiri
 * setiap beberapa detik (garis di tombol aktif menunjukkan sisa waktunya), berhenti
 * sementara saat kursor di atas panel, dan berhenti selamanya setelah pengguna
 * memilih sendiri. Tanpa animasi (motion-safe), peran tidak berganti sendiri.
 */
export default function PeranSection() {
  const [aktif, setAktif] = useState(0);
  const [manual, setManual] = useState(false);
  const [jeda, setJeda] = useState(false);
  const baseId = useId();
  const card = P.cards[aktif];
  const [hiasanA, hiasanB] = HIASAN[card.avatar];

  return (
    <section aria-labelledby="sekolah-peran" className="relative isolate overflow-hidden bg-white py-16 lg:py-24">
      <DoodleLatar />
      <div className={CONTAINER} onMouseEnter={() => setJeda(true)} onMouseLeave={() => setJeda(false)}>
        <Reveal>
          <SectionHead kicker={P.kicker} title={<span id="sekolah-peran">{P.title}</span>} subtitle={P.subtitle} />
        </Reveal>

        <div role="tablist" aria-label={P.tabsLabel} className="mx-auto mt-10 flex w-full max-w-[560px] gap-1.5 rounded-full bg-surface-toggle p-1.5">
          {P.cards.map((c, i) => {
            const on = i === aktif;
            return (
              <button
                key={c.kicker}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${baseId}-panel`}
                onClick={() => {
                  setAktif(i);
                  setManual(true);
                }}
                className={`relative flex h-12 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full px-2 text-[13px] font-bold transition sm:text-[15px] ${
                  on ? "bg-white text-orbit-1 shadow-lift" : "text-prose hover:text-space-2"
                }`}
              >
                <img src={AVATAR[c.avatar]} alt="" className="hidden h-8 w-8 object-contain object-top sm:block" />
                {c.kicker.replace(/^Untuk /, "")}
                {on && !manual && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-5 bottom-1 h-[3px] origin-left rounded-full bg-gradient-orbit-x motion-safe:animate-ob-isi"
                    style={{ animationDuration: `${LAMA}ms`, animationTimingFunction: "linear", animationPlayState: jeda ? "paused" : "running" }}
                    onAnimationEnd={() => setAktif((a) => (a + 1) % P.cards.length)}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          key={aktif}
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${aktif}`}
          className="mx-auto mt-10 grid max-w-[1080px] items-center gap-10 rounded-[32px] bg-white p-6 shadow-[0_18px_60px_rgba(16,26,51,0.08)] ring-1 ring-rim-faint motion-safe:animate-ob-muncul sm:p-10 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:p-14"
        >
          <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[300px]">
            <span className={`absolute inset-[6%] rounded-full bg-gradient-to-br ${LATAR[card.tone]}`} />
            <StarShape className="absolute right-[6%] top-[10%] h-6 w-6 text-sun-2 motion-safe:animate-ob-twinkle" />
            <StarShape className="absolute bottom-[14%] left-[4%] h-4 w-4 text-sun-2 [animation-delay:-1.5s] motion-safe:animate-ob-twinkle" />
            <img src={AVATAR[card.avatar]} alt="" className="absolute inset-x-[14%] bottom-[8%] w-[72%] motion-safe:animate-ob-float" />
            <IkonMelayang src={hiasanA} className="left-[-4%] top-[18%] h-14 w-14 lg:h-16 lg:w-16" rot={-12} delay="-1s" keluar={0} />
            <IkonMelayang src={hiasanB} className="bottom-[4%] right-[-4%] h-14 w-14 lg:h-16 lg:w-16" rot={12} delay="-3s" keluar={2} />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.06em] text-orbit-1">{card.kicker}</p>
            <h3 className="mt-3 text-balance text-[26px] font-bold leading-tight text-space-2 lg:text-[34px]">{card.title}</h3>
            <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {card.points.map((point, i) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-2xl bg-surface-soft px-4 py-3 text-sm leading-[1.5] text-space-1 transition hover:-translate-y-0.5 hover:bg-cloud motion-safe:animate-ob-muncul lg:text-[15px]"
                  style={{ animationDelay: `${120 + i * 70}ms` }}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-sun-x text-white">
                    <Check size={12} strokeWidth={3.2} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <ExternalLink href={whatsappLink("sekolah")} className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-orbit-1 hover:underline">
              {P.link}
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
