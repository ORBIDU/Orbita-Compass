import { TENTANG_PAGE_TITLE } from "@/content/tentangKami";
import { usePageTitle } from "@/lib/usePageTitle";
import TentangHero from "@/components/tentang/TentangHero";
import { CeritaSection, NilaiSection } from "@/components/tentang/TentangSections";
import TentangTim from "@/components/tentang/TentangTim";
import NavyCta from "@/components/landing/NavyCta";
import { TENTANG_CTA as C } from "@/content/tentangKami";
import { whatsappLink } from "@/config/brand";

/**
 * Tentang Kami (/tentang-kami), dirombak jadi singkat: hero manifesto, cerita satu
 * kalimat yang menyala saat di-scroll, tiga nilai, lalu kartu tim dan ajakan
 * penutup. Teks di src/content/tentangKami.ts.
 */
export default function TentangKamiPage() {
  usePageTitle(TENTANG_PAGE_TITLE);

  return (
    <div className="font-sans text-space-2">
      <TentangHero />
      <CeritaSection />
      <NilaiSection />
      <TentangTim />
      <NavyCta
        title={
          <>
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
