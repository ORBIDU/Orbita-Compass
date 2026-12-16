import { Link, Navigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { ROUTES } from "@/config/navigation";
import { PUBLIC_PRESTASI } from "@/content/dashboardPublik";
import { UI } from "@/content/common";
import { useAuth } from "@/context/AuthContext";
import { isPublicAccount } from "@/lib/account";
import { useAsync } from "@/lib/useAsync";
import { usePageTitle } from "@/lib/usePageTitle";
import { listAchievements } from "@/services/achievementService";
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
        <div className="flex max-w-[720px] flex-col gap-1.5 lg:gap-2">
          <nav aria-label={UI.breadcrumb} className="hidden items-center gap-2 text-[13px] text-prose-dim lg:flex">
            <Link to={ROUTES.portal} className="rounded hover:text-space-2 hover:underline">
              {PUBLIC_PRESTASI.breadcrumbHome}
            </Link>
            <ChevronRight size={12} strokeWidth={2.4} aria-hidden="true" className="text-prose-faint" />
            <span aria-current="page" className="font-semibold text-space-2">
              {PUBLIC_PRESTASI.title}
            </span>
          </nav>
          <h1 className="text-2xl font-bold leading-tight text-space-2 lg:text-[30px] lg:tracking-[-0.5px]">{PUBLIC_PRESTASI.title}</h1>
          <p className="text-sm leading-relaxed text-prose lg:text-[15px]">{PUBLIC_PRESTASI.description}</p>
        </div>
        <PrestasiPanel state={achievements} info={PUBLIC_PRESTASI.info} />
      </div>
    </div>
  );
}
