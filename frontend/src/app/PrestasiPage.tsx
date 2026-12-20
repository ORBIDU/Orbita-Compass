import { Navigate } from "react-router-dom";
import { ROUTES } from "@/config/navigation";
import { PUBLIC_PRESTASI } from "@/content/dashboardPublik";
import { useAuth } from "@/context/AuthContext";
import { isPublicAccount } from "@/lib/account";
import { useAsync } from "@/lib/useAsync";
import { usePageTitle } from "@/lib/usePageTitle";
import { listAchievements } from "@/services/achievementService";
import PortalHero from "@/components/portal/PortalHero";
import PrestasiPanel from "@/components/analisis/prestasi/PrestasiPanel";

/**
 * Prestasi (/portal/prestasi) untuk akun publik Siap SNBP (SPEK bagian 12).
 * Isinya sama dengan tab Prestasi di Analisis Potensi, yang tidak dibuka untuk akun publik.
 */
export default function PrestasiPage() {
  usePageTitle(PUBLIC_PRESTASI.title);
  const { user } = useAuth();
  const publicAccount = isPublicAccount(user);
  const achievements = useAsync(listAchievements, [user?.id], publicAccount);

  // Akun sekolah mencatat prestasi di Analisis Potensi.
  if (user && !publicAccount) return <Navigate to={`${ROUTES.analisisPotensi}?tab=prestasi`} replace />;

  return (
    <div className="flex-1 overflow-y-auto bg-surface-soft">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-4 pb-8 pt-4 sm:px-6 lg:gap-6 lg:px-10 lg:pb-12 lg:pt-7">
        <PortalHero crumbs={[{ label: PUBLIC_PRESTASI.breadcrumbHome, to: ROUTES.portal }]} title={PUBLIC_PRESTASI.title} description={PUBLIC_PRESTASI.description} />
        <PrestasiPanel state={achievements} info={PUBLIC_PRESTASI.info} />
      </div>
    </div>
  );
}
