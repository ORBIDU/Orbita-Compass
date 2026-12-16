import { useEffect } from "react";
import { useHashScroll } from "@/lib/useHashScroll";
import { Link } from "react-router-dom";
import { ROUTES } from "@/config/navigation";
import { SNBP_CTA, SNBP_PENUTUP } from "@/content/siapSnbpPublik";
import NavyCta from "@/components/landing/NavyCta";
import { useLandingNav } from "@/components/landing/useLandingNav";
import SnbpHero from "@/components/siapSnbp/SnbpHero";
import { ContohSection, FaktorSection, FaqSection, LangkahSection, MasalahSection } from "@/components/siapSnbp/SnbpSections";
import { SNBP_HOME_TITLE } from "@/lib/usePageTitle";

/**
 * Landing Siap SNBP publik (SPEK_SISWA bagian 12). Tampil di "/" pada
 * siap-snbp.orbidu.com dan di /siap-snbp pada situs utama. Semua teks di
 * src/content/siapSnbpPublik.ts; ilustrasi memakai aset situs publik yang sudah ada.
 */
export default function SiapSnbpLandingPage() {
  const { loggedIn } = useLandingNav();

  useEffect(() => {
    document.title = SNBP_HOME_TITLE;
  }, []);
  useHashScroll();

  return (
    <div className="font-sans text-space-2">
      <SnbpHero />
      <MasalahSection />
      <FaktorSection />
      <LangkahSection />
      <ContohSection />
      <FaqSection />
      <NavyCta
        title={SNBP_PENUTUP.title}
        body={SNBP_PENUTUP.body}
        cta={loggedIn ? SNBP_CTA.loggedIn : SNBP_CTA.guest}
        to={loggedIn ? ROUTES.persiapanSnbp : ROUTES.daftar}
        extra={
          !loggedIn && (
            <Link to={ROUTES.masuk} className="flex h-12 items-center px-3 text-[15px] font-semibold text-white transition hover:text-sun-2">
              {SNBP_CTA.masuk}
            </Link>
          )
        }
      />
    </div>
  );
}
