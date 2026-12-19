import { Suspense, lazy, useEffect } from "react";
import HeroSection from "@/components/landing/sections/HeroSection";
import KampusMarqueeSection from "@/components/landing/sections/KampusMarqueeSection";
import ProblemSection from "@/components/landing/sections/ProblemSection";
import TenangSection from "@/components/landing/sections/TenangSection";
import RasionalisasiPreviewSection from "@/components/landing/sections/RasionalisasiPreviewSection";
import JurusanPreviewSection from "@/components/landing/sections/JurusanPreviewSection";
import ContohSoalSection from "@/components/landing/sections/ContohSoalSection";
import FinalCtaSection from "@/components/landing/sections/FinalCtaSection";
import FaqList from "@/components/faq/FaqList";
import FaqKontak from "@/components/faq/FaqKontak";
import { HOME_TITLE } from "@/lib/usePageTitle";
import { useHashScroll } from "@/lib/useHashScroll";

// Dimuat terpisah: kartunya membawa daftar ratusan logo kampus (lib/kampusLogoSemua.ts).
const KampusPreviewSection = lazy(() => import("@/components/landing/sections/KampusPreviewSection"));

/**
 * Beranda ORBIDU (docs/design/publik/Beranda-Desktop.jpg, SPEK bagian 1).
 * Setelah Tenang ada preview fitur gratis (SPEK bagian 13): Rasionalisasi SNBP,
 * Eksplor Jurusan, Eksplor Kampus, contoh soal, ajakan penutup, lalu FAQ dan Hubungi Kami. Preview Berita ditambahkan di
 * tahap 12C. Semua teks ada di src/content/landing.ts. Header, footer, dan
 * tombol konsultasi dari PublicLayout.
 */
export default function LandingPage() {
  // Beranda memakai judul lengkap dengan tagline.
  useEffect(() => {
    document.title = HOME_TITLE;
  }, []);
  useHashScroll();

  return (
    <div className="font-sans text-space-2">
      <HeroSection />
      <KampusMarqueeSection />
      <ProblemSection />
      <TenangSection />
      <RasionalisasiPreviewSection />
      <JurusanPreviewSection />
      <Suspense fallback={null}>
        <KampusPreviewSection />
      </Suspense>
      <ContohSoalSection />
      <FinalCtaSection />
      {/* FAQ dan Hubungi Kami paling bawah (dulu halaman /faq): /#faq dan /#kontak. */}
      <FaqList />
      <FaqKontak />
    </div>
  );
}
