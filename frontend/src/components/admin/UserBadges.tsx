import { ADMIN_USERS, ROLE_LABEL } from "@/content/admin";
import type { Role } from "@/types/backend";

const ROLE_TONE: Record<Role, string> = {
  STUDENT: "bg-tint-blue-bg text-tint-blue-fg",
  BK_TEACHER: "bg-tint-purple-bg text-tint-purple-fg",
  WALI_KELAS: "bg-tint-teal-bg text-tint-teal-fg",
  ADMIN: "bg-tint-navy-bg text-tint-navy-fg",
};

const chip = "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold";

export function RoleBadge({ role }: { role: Role }) {
  return <span className={`${chip} ${ROLE_TONE[role]}`}>{ROLE_LABEL[role]}</span>;
}

export function StatusBadge({ pending }: { pending: boolean }) {
  return pending ? (
    <span className={`${chip} bg-tint-amber-bg text-tint-amber-fg`} title={ADMIN_USERS.statusHint.pending}>
      {ADMIN_USERS.status.pending}
    </span>
  ) : (
    <span className={`${chip} bg-tint-green-bg text-tint-green-fg`}>{ADMIN_USERS.status.active}</span>
  );
}
