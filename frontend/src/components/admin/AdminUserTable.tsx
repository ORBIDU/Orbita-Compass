import { UserCog } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import { RoleBadge, StatusBadge } from "@/components/admin/UserBadges";
import { ADMIN_USERS } from "@/content/admin";
import { formatDate } from "@/lib/datetime";
import { formatKelas, initialsOf } from "@/lib/user";
import { isPendingActivation } from "@/lib/adminUsers";
import type { AdminUser } from "@/types/admin";

interface AdminUserTableProps {
  users: AdminUser[];
  /** Id akun yang sedang login: perannya tidak bisa diubah dari sini. */
  selfId: string | undefined;
  onChangeRole: (user: AdminUser) => void;
}

function schoolLine(u: AdminUser): string {
  const parts = [u.profile?.schoolName, formatKelas(u.profile?.grade)].filter(Boolean);
  return parts.length > 0 ? parts.join(" · ") : ADMIN_USERS.noSchool;
}

function RoleButton({ user, self, onClick }: { user: AdminUser; self: boolean; onClick: () => void }) {
  if (self) return <span className="text-xs font-medium text-prose-dim">{ADMIN_USERS.you}</span>;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ADMIN_USERS.changeRoleFor(user.name)}
      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-rim px-3 text-xs font-semibold text-orbit-1 transition-colors hover:bg-surface-sky"
    >
      <UserCog size={15} aria-hidden="true" />
      {ADMIN_USERS.changeRole}
    </button>
  );
}

/** Daftar akun: tabel di desktop, kartu di HP/tablet. */
export default function AdminUserTable({ users, selfId, onChangeRole }: AdminUserTableProps) {
  const C = ADMIN_USERS.columns;
  return (
    <>
      {/* Desktop */}
      <div className="hidden overflow-hidden rounded-card border border-rim-soft bg-white lg:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-rim-soft bg-surface-soft text-xs font-semibold text-prose">
            <tr>
              <th scope="col" className="px-5 py-3">{C.user}</th>
              <th scope="col" className="px-4 py-3">{C.role}</th>
              <th scope="col" className="px-4 py-3">{C.school}</th>
              <th scope="col" className="px-4 py-3">{C.status}</th>
              <th scope="col" className="px-4 py-3">{C.created}</th>
              <th scope="col" className="px-5 py-3 text-right">{C.action}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rim-soft">
            {users.map((u) => (
              <tr key={u.id} className="align-middle">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar src={u.avatarUrl} initials={initialsOf(u.name)} className="h-9 w-9 text-xs" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-space-2">{u.name}</p>
                      <p className="truncate text-xs text-prose">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5"><RoleBadge role={u.role} /></td>
                <td className="max-w-[220px] px-4 py-3.5 text-prose">{schoolLine(u)}</td>
                <td className="px-4 py-3.5"><StatusBadge pending={isPendingActivation(u)} /></td>
                <td className="whitespace-nowrap px-4 py-3.5 text-prose">{formatDate(u.createdAt)}</td>
                <td className="px-5 py-3.5 text-right">
                  <RoleButton user={u} self={u.id === selfId} onClick={() => onChangeRole(u)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* HP / tablet */}
      <ul className="flex flex-col gap-3 lg:hidden">
        {users.map((u) => (
          <li key={u.id} className="flex flex-col gap-3 rounded-card border border-rim-soft bg-white p-4">
            <div className="flex items-start gap-3">
              <Avatar src={u.avatarUrl} initials={initialsOf(u.name)} className="h-10 w-10 text-xs" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-space-2">{u.name}</p>
                <p className="break-all text-xs text-prose">{u.email}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <RoleBadge role={u.role} />
              <StatusBadge pending={isPendingActivation(u)} />
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
              <dt className="text-prose-dim">{C.school}</dt>
              <dt className="text-prose-dim">{C.created}</dt>
              <dd className="text-space-2">{schoolLine(u)}</dd>
              <dd className="text-space-2">{formatDate(u.createdAt)}</dd>
            </dl>
            <div className="flex justify-end border-t border-rim-soft pt-3">
              <RoleButton user={u} self={u.id === selfId} onClick={() => onChangeRole(u)} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
