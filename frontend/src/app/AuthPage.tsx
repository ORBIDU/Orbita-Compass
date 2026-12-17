import { Link } from "react-router-dom";
import { ROUTES } from "@/config/navigation";
import { AUTH_MASUK as COPY, AUTH_PANEL } from "@/content/auth";
import GoogleButton from "@/components/auth/GoogleButton";
import MasukForm from "@/components/auth/MasukForm";
import { usePageTitle } from "@/lib/usePageTitle";
import { PAGE_TITLES } from "@/content/common";

/**
 * Halaman Masuk (/masuk). Setelah berhasil, GuestOnly (routes/guards.tsx) yang
 * menentukan halaman tujuan (atau /aktivasi untuk login pertama).
 */

export default function AuthPage() {
  usePageTitle(PAGE_TITLES.masuk);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="font-accent text-[26px] font-bold leading-none text-sun-1 lg:text-[28px]">{AUTH_PANEL.greeting}</p>
        <h1 className="text-[26px] font-bold leading-tight tracking-[-0.4px] text-space-2 lg:text-[30px] lg:tracking-[-0.5px]">
          {COPY.title}
        </h1>
        <p className="text-[15px] leading-[1.55] text-prose">{COPY.subtitle}</p>
      </div>

      <GoogleButton />
      <MasukForm />

      <p className="text-center text-sm leading-relaxed text-prose">
        {COPY.noAccount}{" "}
        <Link to={ROUTES.daftar} className="rounded font-semibold text-orbit-1 hover:underline">
          {COPY.registerCta}
        </Link>
      </p>
    </div>
  );
}
