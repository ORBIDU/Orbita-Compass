import { Link } from "react-router-dom";
import { Building2, Calculator, Landmark, Lock, PenLine, ShieldCheck } from "lucide-react";
import { ROUTES } from "@/config/navigation";
import { LATIHAN_PILIHAN as T } from "@/content/latihanSoal";
import Reveal from "@/components/landing/motion/Reveal";
import { CONTAINER } from "@/components/landing/primitives";
import { UbinIkon, type Warna } from "./Hiasan";

type Key = keyof typeof T.items;

const PILIHAN: { key: Key; to: string | null; icon: typeof PenLine; warna: Warna }[] = [
  { key: "snbt", to: ROUTES.persiapanUjian("snbt"), icon: PenLine, warna: "sun" },
  { key: "snbp", to: ROUTES.persiapanSnbp, icon: Landmark, warna: "hijau" },
  // TKA dan SKD menyusul (PUBLIC_UJIAN di config/navigation.ts).
  { key: "tka", to: null, icon: Calculator, warna: "orbit" },
  { key: "skd", to: null, icon: ShieldCheck, warna: "ungu" },
  { key: "mandiri", to: null, icon: Building2, warna: "merah" },
];

/**
 * Pilihan ujian. Semua menuju dashboard (portal Persiapan). Tamu dibawa ke Daftar
 * dulu, lalu setelah daftar/masuk langsung ke halaman yang dipilih.
 */
export default function UjianPilihan({ loggedIn, staffPortal }: { loggedIn: boolean; /** Guru/admin: ke portalnya sendiri. */ staffPortal: string | null }) {
  return (
    <section className="relative py-16 lg:py-24">
      <div className={CONTAINER}>
        <Reveal className="text-center">
          <h2 className="text-[28px] font-bold text-space-2 sm:text-[34px] lg:text-[40px]">{T.title}</h2>
          <p className="mt-2 text-base text-prose">{T.subtitle}</p>
        </Reveal>
        <ul className="mx-auto mt-10 grid max-w-[1200px] grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-5">
          {PILIHAN.map((p, i) => {
            const item = T.items[p.key];
            const isi = (
              <>
                <span className="relative block h-14 w-14">
                  <UbinIkon icon={p.icon} warna={p.warna} className="inset-0 h-14 w-14" delay={`-${i * 0.7}s`} />
                </span>
                <span className="mt-5 block text-lg font-bold text-space-2">{item.title}</span>
                <span className="mt-1 block text-sm text-prose">{item.desc}</span>
                <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-orbit-1">
                  {!p.to ? (
                    <span className="rounded-full bg-surface-track px-2.5 py-1 text-xs text-prose">{T.soon}</span>
                  ) : loggedIn ? null : (
                    <>
                      <Lock size={14} aria-hidden="true" />
                      {T.guestNote}
                    </>
                  )}
                </span>
              </>
            );
            const kelas = "group flex h-full flex-col rounded-3xl bg-white p-5 shadow-card ring-1 ring-rim-soft";
            if (!p.to) {
              return (
                <Reveal as="li" key={p.key} delay={i * 60} className="min-[480px]:max-lg:last:col-span-2">
                  <div aria-disabled="true" className={`${kelas} opacity-70`}>
                    {isi}
                  </div>
                </Reveal>
              );
            }
            const to = !loggedIn ? ROUTES.daftar : staffPortal ?? p.to;
            return (
              <Reveal as="li" key={p.key} delay={i * 60}>
                <Link
                  to={to}
                  state={!loggedIn ? { from: p.to } : undefined}
                  className={`${kelas} transition hover:-translate-y-1 hover:shadow-card-hover`}
                >
                  {isi}
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
