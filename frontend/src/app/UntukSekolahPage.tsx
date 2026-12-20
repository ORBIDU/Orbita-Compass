import { SEKOLAH_CTA, SEKOLAH_PAGE_TITLE } from "@/content/untukSekolah";
import { whatsappLink } from "@/config/brand";
import { usePageTitle } from "@/lib/usePageTitle";
import SekolahHero from "@/components/sekolah/SekolahHero";
import PeranSection from "@/components/sekolah/PeranSection";
import ManfaatSection from "@/components/sekolah/ManfaatSection";
import SekolahFitur from "@/components/sekolah/SekolahFitur";
import CaraKerjaSection from "@/components/sekolah/CaraKerjaSection";
import NavyCta from "@/components/landing/NavyCta";

/**
 * Kemitraan Sekolah (/sekolah, dulu Untuk Sekolah), dirombak total dari desain awal
 * supaya lebih hidup: hero dashboard Guru BK di kertas kotak-kotak, peran yang berganti
 * sendiri, fitur dengan contoh tampilan, manfaat di langit navy, dan roadmap maskot.
 * Teks di src/content/untukSekolah.ts; header, footer, dan tombol konsultasi dari PublicLayout.
 */
export default function UntukSekolahPage() {
  usePageTitle(SEKOLAH_PAGE_TITLE);
  const C = SEKOLAH_CTA;

  return (
    <div className="font-sans text-space-2">
      <SekolahHero />
      <PeranSection />
      <SekolahFitur />
      <ManfaatSection />
      <CaraKerjaSection />
      <NavyCta
        title={
          <>
            <span className="block">{C.titleTop}</span>
            {C.titleLead}
            <span className="text-sun-2">{C.titleAccent}</span>
          </>
        }
        body={C.body}
        cta={C.cta}
        href={whatsappLink("sekolah")}
      />
    </div>
  );
}
