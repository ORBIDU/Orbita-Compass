import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, UserPlus, Users } from "lucide-react";
import AdminPage from "@/components/admin/AdminPage";
import AdminStatGrid from "@/components/admin/AdminStatGrid";
import StaffHero from "@/components/portal/StaffHero";
import { CardSkeleton } from "@/components/dashboard/DashCard";
import { PanelError } from "@/components/ui/PanelState";
import { ROUTES } from "@/config/navigation";
import { ADMIN_DASHBOARD, ADMIN_HEADER, ADMIN_TITLES } from "@/content/admin";
import { useAuth } from "@/context/AuthContext";
import { useAsync } from "@/lib/useAsync";
import { usePageTitle } from "@/lib/usePageTitle";
import { getAdminStats, getAdminUsers } from "@/services/adminService";
import { isPendingActivation } from "@/lib/adminUsers";

/** Beranda Admin (/admin): ringkasan platform dan akses cepat. */
export default function AdminDashboardPage() {
  usePageTitle(ADMIN_TITLES.dashboard);
  const { user } = useAuth();
  const stats = useAsync(() => getAdminStats(), []);
  const users = useAsync(() => getAdminUsers(), []);
  const pending = users.data?.filter(isPendingActivation).length;

  return (
    <AdminPage>
      <StaffHero name={user?.name ?? ""} body={ADMIN_DASHBOARD.heroBody} chips={[ADMIN_HEADER.role]} />

      {stats.error ? (
        <PanelError onRetry={stats.reload} />
      ) : stats.data ? (
        <AdminStatGrid stats={stats.data} />
      ) : (
        <CardSkeleton lines={2} />
      )}

      <section aria-labelledby="admin-quick-title" className="flex flex-col gap-3">
        <h2 id="admin-quick-title" className="text-[17px] font-bold text-space-2 lg:text-lg">
          {ADMIN_DASHBOARD.quickTitle}
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          <QuickCard
            to={ROUTES.adminTambahSiswa}
            icon={<UserPlus size={22} aria-hidden="true" />}
            iconClass="bg-gradient-orbit text-white"
            title={ADMIN_DASHBOARD.newStudent.title}
            body={ADMIN_DASHBOARD.newStudent.body}
            cta={ADMIN_DASHBOARD.newStudent.cta}
          />
          <QuickCard
            to={ROUTES.adminPengguna}
            icon={<Users size={22} aria-hidden="true" />}
            iconClass="bg-tint-blue-bg text-tint-blue-fg"
            title={ADMIN_DASHBOARD.users.title}
            body={ADMIN_DASHBOARD.users.body}
            cta={ADMIN_DASHBOARD.users.cta}
            note={pending === undefined ? undefined : ADMIN_DASHBOARD.pending(pending)}
            noteWarn={!!pending}
          />
        </div>
      </section>
    </AdminPage>
  );
}

interface QuickCardProps {
  to: string;
  icon: ReactNode;
  iconClass: string;
  title: string;
  body: string;
  cta: string;
  note?: string;
  noteWarn?: boolean;
}

function QuickCard({ to, icon, iconClass, title, body, cta, note, noteWarn }: QuickCardProps) {
  return (
    <Link
      to={to}
      className="group flex flex-col gap-3 rounded-card border border-rim-soft bg-white p-5 transition-colors hover:border-orbit-1/40 lg:p-6"
    >
      <div className="flex items-start gap-4">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconClass}`}>{icon}</span>
        <div className="min-w-0">
          <p className="text-base font-bold text-space-2">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-prose">{body}</p>
          {note && (
            <p
              className={`mt-2 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                noteWarn ? "bg-tint-amber-bg text-tint-amber-fg" : "bg-tint-green-bg text-tint-green-fg"
              }`}
            >
              {note}
            </p>
          )}
        </div>
      </div>
      <span className="mt-auto inline-flex items-center gap-1.5 self-end text-sm font-semibold text-orbit-1 group-hover:underline">
        {cta}
        <ArrowRight size={16} aria-hidden="true" />
      </span>
    </Link>
  );
}
