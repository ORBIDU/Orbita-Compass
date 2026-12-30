import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "@/config/navigation";
import { PAGE_TITLES } from "@/content/common";
import { AUTH_DAFTAR as COPY, AUTH_GATE, AUTH_PANEL } from "@/content/auth";
import AuthAlert from "@/components/auth/AuthAlert";
import { fromState } from "@/lib/activation";
import { memberFeature } from "@/lib/memberGate";
import GoogleButton from "@/components/auth/GoogleButton";
import DaftarForm from "@/components/auth/DaftarForm";
import { usePageTitle } from "@/lib/usePageTitle";

/**
 * Halaman Daftar mandiri (/daftar) untuk siswa yang ingin mengakses ORBIDU
 * tanpa menunggu akun dari sekolah. Akunnya menjadi akun publik (SPEK bagian
 * 12–13), jadi setelah berhasil GuestOnly mengarahkan ke Dashboard ringan.
 */

export default function DaftarPage() {
  usePageTitle(PAGE_TITLES.daftar);
  const location = useLocation();
  // Datang dari halaman yang wajib login: jelaskan alasannya, dan bawa alamat asal saat pindah Masuk/Daftar.
  const feature = memberFeature(fromState(location.state));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="font-accent text-[26px] font-bold leading-none text-sun-1 lg:text-[28px]">{AUTH_PANEL.greeting}</p>
        <h1 className="text-[26px] font-bold leading-tight tracking-[-0.4px] text-space-2 lg:text-[30px] lg:tracking-[-0.5px]">
          {COPY.title}
        </h1>
        <p className="text-[15px] leading-[1.55] text-prose">{COPY.subtitle}</p>
      </div>

      {feature && <AuthAlert tone="info">{AUTH_GATE.note(feature)}</AuthAlert>}

      <GoogleButton requireConsent />
      <DaftarForm />

      <p className="text-center text-sm leading-relaxed text-prose">
        {COPY.hasAccount}{" "}
        <Link to={ROUTES.masuk} state={location.state} className="rounded font-semibold text-orbit-1 hover:underline">
          {COPY.loginCta}
        </Link>
      </p>
    </div>
  );
}
