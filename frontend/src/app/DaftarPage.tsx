import { Link } from "react-router-dom";
import { ROUTES } from "@/config/navigation";
import { PAGE_TITLES } from "@/content/common";
import { AUTH_DAFTAR, AUTH_PANEL } from "@/content/auth";
import DaftarForm from "@/components/auth/DaftarForm";
import { usePageTitle } from "@/lib/usePageTitle";

/**
 * Halaman Daftar mandiri (/daftar) untuk siswa yang ingin mengakses ORBIDU
 * tanpa menunggu akun dari sekolah. Setelah berhasil, GuestOnly mengarahkan
 * siswa ke portal (/portal/analisis-potensi).
 */
export default function DaftarPage() {
  usePageTitle(PAGE_TITLES.daftar);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="font-accent text-[26px] font-bold leading-none text-sun-1 lg:text-[28px]">{AUTH_PANEL.greeting}</p>
        <h1 className="text-[26px] font-bold leading-tight tracking-[-0.4px] text-space-2 lg:text-[30px] lg:tracking-[-0.5px]">
          {AUTH_DAFTAR.title}
        </h1>
        <p className="text-[15px] leading-[1.55] text-prose">{AUTH_DAFTAR.subtitle}</p>
      </div>

      <DaftarForm />

      <p className="text-center text-sm leading-relaxed text-prose">
        {AUTH_DAFTAR.hasAccount}{" "}
        <Link to={ROUTES.masuk} className="rounded font-semibold text-orbit-1 hover:underline">
          {AUTH_DAFTAR.loginCta}
        </Link>
      </p>
    </div>
  );
}
