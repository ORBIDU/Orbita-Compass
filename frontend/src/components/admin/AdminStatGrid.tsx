import { BookOpen, ClipboardCheck, Compass, GraduationCap, HeartHandshake, Landmark, UserCog, Users, type LucideIcon } from "lucide-react";
import { ADMIN_DASHBOARD } from "@/content/admin";
import type { AdminStats } from "@/types/admin";

const ITEMS: { key: keyof AdminStats; icon: LucideIcon; tone: string }[] = [
  { key: "totalUsers", icon: Users, tone: "bg-tint-blue-bg text-tint-blue-fg" },
  { key: "totalStudents", icon: GraduationCap, tone: "bg-tint-teal-bg text-tint-teal-fg" },
  { key: "totalTeachers", icon: UserCog, tone: "bg-tint-purple-bg text-tint-purple-fg" },
  { key: "totalCompassAnalyses", icon: Compass, tone: "bg-tint-orange-bg text-tint-orange-fg" },
  { key: "totalTryouts", icon: ClipboardCheck, tone: "bg-tint-green-bg text-tint-green-fg" },
  { key: "totalBkBookings", icon: HeartHandshake, tone: "bg-tint-amber-bg text-tint-amber-fg" },
  { key: "totalUniversities", icon: Landmark, tone: "bg-tint-navy-bg text-tint-navy-fg" },
  { key: "totalMajors", icon: BookOpen, tone: "bg-tint-navy-bg text-tint-navy-fg" },
];

const NUMBER = new Intl.NumberFormat("id-ID");

/** Delapan angka dari GET /admin/stats. */
export default function AdminStatGrid({ stats }: { stats: AdminStats }) {
  return (
    <section aria-labelledby="admin-stats-title" className="flex flex-col gap-3">
      <h2 id="admin-stats-title" className="text-[17px] font-bold text-space-2 lg:text-lg">
        {ADMIN_DASHBOARD.statsTitle}
      </h2>
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {ITEMS.map(({ key, icon: Icon, tone }) => (
          <div key={key} className="flex flex-col gap-3 rounded-card border border-rim-soft bg-white p-4 sm:p-5 lg:p-6">
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone}`}>
              <Icon size={18} aria-hidden="true" />
            </span>
            <div className="flex flex-col-reverse gap-0.5">
              <dt className="text-xs font-medium text-prose sm:text-sm">{ADMIN_DASHBOARD.stats[key]}</dt>
              <dd className="text-2xl font-bold tracking-tight text-space-2 sm:text-3xl">{NUMBER.format(stats[key])}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
