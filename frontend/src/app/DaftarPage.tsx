import { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "@/config/navigation";
import { PAGE_TITLES } from "@/content/common";
import { AKTIVASI, AUTH_DAFTAR as COPY, AUTH_GATE, AUTH_GOOGLE, AUTH_PANEL } from "@/content/auth";
import AuthAlert from "@/components/auth/AuthAlert";
import { ConsentCheckbox } from "@/components/auth/ActivationForms";
import { fromState } from "@/lib/activation";
import { memberFeature } from "@/lib/memberGate";
import GoogleButton from "@/components/auth/GoogleButton";
import DaftarForm from "@/components/auth/DaftarForm";
import { GOOGLE_LOGIN_READY } from "@/services/authService";
import { usePageTitle } from "@/lib/usePageTitle";

/**
 * Halaman Daftar mandiri (/daftar) untuk siswa yang ingin mengakses ORBIDU
 * tanpa menunggu akun dari sekolah. Akunnya menjadi akun publik (SPEK bagian
 * 12–13), jadi setelah berhasil GuestOnly mengarahkan ke Dashboard ringan.
 * Satu kotak centang persetujuan Syarat & Ketentuan dipakai bersama oleh
 * pendaftaran Google (1 langkah langsung di bawah tombol) maupun form email.
 */

export default function DaftarPage() {
  usePageTitle(PAGE_TITLES.daftar);
  const location = useLocation();
  // Datang dari halaman yang wajib login: jelaskan alasannya, dan bawa alamat asal saat pindah Masuk/Daftar.
  const feature = memberFeature(fromState(location.state));

  const [terms, setTerms] = useState(false);
  const [termsError, setTermsError] = useState<string | undefined>(undefined);
  const termsRef = useRef<HTMLInputElement>(null);

  function validateTerms(): boolean {
    if (terms) {
      setTermsError(undefined);
      return true;
    }
    setTermsError(AKTIVASI.errors.termsEmpty);
    termsRef.current?.focus();
    return false;
  }

  const C = AKTIVASI.consent;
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

      <div className="flex flex-col gap-3.5">
        <GoogleButton consentAccepted={terms} onBeforeClick={validateTerms} hideDivider />
        <ConsentCheckbox
          inputRef={termsRef}
          checked={terms}
          onChange={(v) => {
            setTerms(v);
            if (v) setTermsError(undefined);
          }}
          error={termsError}
        >
          {C.terms.before}
          <Link to={ROUTES.syaratKetentuan} target="_blank" rel="noopener noreferrer" className="font-semibold text-orbit-1 hover:underline">
            {C.terms.terms}
          </Link>
          {C.terms.between}
          <Link to={ROUTES.kebijakanPrivasi} target="_blank" rel="noopener noreferrer" className="font-semibold text-orbit-1 hover:underline">
            {C.terms.privacy}
          </Link>
          {C.terms.after}
        </ConsentCheckbox>
        {GOOGLE_LOGIN_READY && (
          <div className="flex items-center gap-3 text-xs font-medium text-prose-dim" aria-hidden="true">
            <span className="h-px flex-1 bg-rim-soft" />
            {AUTH_GOOGLE.divider}
            <span className="h-px flex-1 bg-rim-soft" />
          </div>
        )}
      </div>

      <DaftarForm termsAccepted={terms} onValidateTerms={validateTerms} />

      <p className="text-center text-sm leading-relaxed text-prose">
        {COPY.hasAccount}{" "}
        <Link to={ROUTES.masuk} state={location.state} className="rounded font-semibold text-orbit-1 hover:underline">
          {COPY.loginCta}
        </Link>
      </p>
    </div>
  );
}
