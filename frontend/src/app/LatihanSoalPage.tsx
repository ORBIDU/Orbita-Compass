import { BRAND } from "@/config/brand";
import { ROUTES, STAFF_HOME } from "@/config/navigation";
import { PAGE_TITLES } from "@/content/common";
import { useAuth } from "@/context/AuthContext";
import { usePageTitle } from "@/lib/usePageTitle";
import LatihanHero from "@/components/latihan/LatihanHero";
import LatihanFitur from "@/components/latihan/LatihanFitur";
import UjianPilihan from "@/components/latihan/UjianPilihan";
import LatihanCta from "@/components/latihan/LatihanCta";
import DoodleLatar from "@/components/landing/DoodleLatar";

/**
 * /latihan-soal (SPEK 12E): halaman pengenalan Latihan Soal, terbuka untuk semua.
 * Latihannya sendiri dikerjakan di dashboard (portal → Persiapan → Siap TKA/SNBT/SKD,
 * dan Siap SNBP untuk rasionalisasi). Tamu diajak daftar dulu, lalu dibawa ke sana.
 */
export default function LatihanSoalPage() {
  usePageTitle(PAGE_TITLES.latihanSoal);
  const { status, user } = useAuth();
  const loggedIn = status === "authenticated";
  const staffPortal = (user && STAFF_HOME[user.role]) || null;
  const target = staffPortal ?? ROUTES.persiapanUjian("snbt");
  const to = loggedIn ? target : ROUTES.daftar;
  const state = loggedIn ? undefined : { from: target };

  return (
    <>
      <LatihanHero loggedIn={loggedIn} to={to} state={state} />
      {/* Section putih berbagi satu latar doodle supaya tidak polos dan menyambung. */}
      <div className="relative isolate bg-white">
      <DoodleLatar ubin={10} />
      <LatihanFitur brand={BRAND.name} />
      <UjianPilihan loggedIn={loggedIn} staffPortal={staffPortal} />
      </div>
      <LatihanCta loggedIn={loggedIn} to={to} state={state} />
    </>
  );
}
