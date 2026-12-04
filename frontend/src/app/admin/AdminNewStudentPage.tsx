import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, FileSpreadsheet, UserPlus, type LucideIcon } from "lucide-react";
import AdminPage from "@/components/admin/AdminPage";
import BulkImport from "@/components/admin/BulkImport";
import NewStudentForm from "@/components/admin/NewStudentForm";
import { ROUTES } from "@/config/navigation";
import { ADMIN_TITLES, NEW_STUDENT } from "@/content/admin";
import { usePageTitle } from "@/lib/usePageTitle";

type Tab = "single" | "bulk";
const TABS: { key: Tab; icon: LucideIcon }[] = [
  { key: "single", icon: UserPlus },
  { key: "bulk", icon: FileSpreadsheet },
];

/** Tambah Akun Siswa (/admin/pengguna/baru): satu per satu atau impor CSV (?cara=csv). */
export default function AdminNewStudentPage() {
  usePageTitle(ADMIN_TITLES.newStudent);
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState<Tab>(params.get("cara") === "csv" ? "bulk" : "single");

  function choose(next: Tab) {
    setTab(next);
    setParams(next === "bulk" ? { cara: "csv" } : {}, { replace: true });
  }

  return (
    <AdminPage title={NEW_STUDENT.title} subtitle={NEW_STUDENT.subtitle}>
      <Link
        to={ROUTES.adminPengguna}
        className="order-first inline-flex min-h-9 items-center gap-2 self-start text-sm font-semibold text-prose hover:text-space-2"
      >
        <ArrowLeft size={16} aria-hidden="true" /> {NEW_STUDENT.back}
      </Link>

      <div role="tablist" aria-label={NEW_STUDENT.tabsLabel} className="flex gap-2">
        {TABS.map(({ key, icon: Icon }) => {
          const active = tab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              id={`tab-${key}`}
              aria-selected={active}
              aria-controls={`panel-${key}`}
              tabIndex={active ? 0 : -1}
              onClick={() => choose(key)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  const next = key === "single" ? "bulk" : "single";
                  choose(next);
                  document.getElementById(`tab-${next}`)?.focus();
                }
              }}
              className={`inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition ${
                active ? "bg-gradient-orbit text-white shadow-cta" : "border border-rim-soft bg-white text-prose hover:text-space-2"
              }`}
            >
              <Icon size={17} aria-hidden="true" />
              {NEW_STUDENT.tabs[key]}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "single" ? <NewStudentForm /> : <BulkImport />}
      </div>
    </AdminPage>
  );
}
