import { useMemo, useState } from "react";
import { CheckCircle2, Search, UserPlus, Users } from "lucide-react";
import AdminPage from "@/components/admin/AdminPage";
import AdminUserTable from "@/components/admin/AdminUserTable";
import RoleDialog from "@/components/admin/RoleDialog";
import EmptyState from "@/components/ui/EmptyState";
import PageLoader from "@/components/ui/PageLoader";
import { ButtonLink } from "@/components/ui/Button";
import { PanelError } from "@/components/ui/PanelState";
import { ROUTES } from "@/config/navigation";
import { ADMIN_TITLES, ADMIN_USERS, ROLE_DIALOG, ROLE_LABEL } from "@/content/admin";
import { useAuth } from "@/context/AuthContext";
import { isPendingActivation } from "@/lib/adminUsers";
import { useAsync } from "@/lib/useAsync";
import { usePageTitle } from "@/lib/usePageTitle";
import { getAdminUsers } from "@/services/adminService";
import type { AdminUser } from "@/types/admin";
import type { Role } from "@/types/backend";

type StatusFilter = "" | "active" | "pending";

const control =
  "h-11 rounded-xl border border-rim-soft bg-white px-3.5 text-base font-medium text-space-2 focus:border-orbit-1 focus:outline-none focus:ring-2 focus:ring-orbit-1/20 lg:text-sm";

/** Kelola Pengguna (/admin/pengguna): cari, filter, dan ubah peran akun. */
export default function AdminUsersPage() {
  usePageTitle(ADMIN_TITLES.users);
  const { user: me } = useAuth();
  // Saat dimuat ulang (setelah ubah peran) tabel lama tetap tampil.
  const { data, error, reload } = useAsync(() => getAdminUsers(), []);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<Role | "">("");
  const [status, setStatus] = useState<StatusFilter>("");
  const [editing, setEditing] = useState<AdminUser | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const roles = useMemo(() => [...new Set((data ?? []).map((u) => u.role))], [data]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (data ?? []).filter((u) => {
      if (role && u.role !== role) return false;
      if (status && (status === "pending") !== isPendingActivation(u)) return false;
      if (!q) return true;
      return [u.name, u.email, u.profile?.schoolName ?? ""].some((v) => v.toLowerCase().includes(q));
    });
  }, [data, search, role, status]);

  const hasFilter = !!(search || role || status);

  return (
    <AdminPage
      title={ADMIN_USERS.title}
      subtitle={ADMIN_USERS.subtitle}
      aside={
        <ButtonLink to={ROUTES.adminTambahSiswa} className="inline-flex items-center gap-2">
          <UserPlus size={17} aria-hidden="true" />
          {ADMIN_USERS.addStudent}
        </ButtonLink>
      }
    >
      {notice && (
        <p role="status" className="flex items-start gap-2 rounded-2xl bg-tint-green-bg p-3.5 text-sm font-medium text-tint-green-fg">
          <CheckCircle2 size={18} aria-hidden="true" className="mt-px shrink-0" />
          {notice}
        </p>
      )}

      <div className="flex flex-col gap-3 rounded-card border border-rim-soft bg-white p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={17} aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-prose-dim" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label={ADMIN_USERS.searchLabel}
            placeholder={ADMIN_USERS.searchPlaceholder}
            className={`${control} w-full bg-field-bg pl-10 placeholder:text-field-hint focus:bg-white`}
          />
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:flex">
          <select aria-label={ADMIN_USERS.roleFilterLabel} value={role} onChange={(e) => setRole(e.target.value as Role | "")} className={control}>
            <option value="">{ADMIN_USERS.roleAll}</option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {ROLE_LABEL[r]}
              </option>
            ))}
          </select>
          <select aria-label={ADMIN_USERS.statusFilterLabel} value={status} onChange={(e) => setStatus(e.target.value as StatusFilter)} className={control}>
            <option value="">{ADMIN_USERS.statusAll}</option>
            <option value="active">{ADMIN_USERS.status.active}</option>
            <option value="pending">{ADMIN_USERS.status.pending}</option>
          </select>
        </div>
      </div>

      {error ? (
        <PanelError onRetry={reload} />
      ) : !data ? (
        <PageLoader />
      ) : (
        <>
          <p className="text-sm text-prose" aria-live="polite">
            {ADMIN_USERS.total(filtered.length)}
          </p>
          {filtered.length === 0 ? (
            <div className="rounded-card border border-rim-soft bg-white p-6">
              <EmptyState
                icon={Users}
                title={ADMIN_USERS.emptyTitle}
                description={ADMIN_USERS.emptyBody}
                action={
                  hasFilter && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setRole("");
                        setStatus("");
                      }}
                      className="text-sm font-semibold text-orbit-1 hover:underline"
                    >
                      {ADMIN_USERS.resetFilter}
                    </button>
                  )
                }
              />
            </div>
          ) : (
            <AdminUserTable
              users={filtered}
              selfId={me?.id}
              onChangeRole={(u) => {
                setNotice(null);
                setEditing(u);
              }}
            />
          )}
        </>
      )}

      {editing && (
        <RoleDialog
          user={editing}
          onClose={() => setEditing(null)}
          onSaved={(r) => {
            setNotice(ROLE_DIALOG.success(editing.name, ROLE_LABEL[r]));
            setEditing(null);
            reload();
          }}
        />
      )}
    </AdminPage>
  );
}
