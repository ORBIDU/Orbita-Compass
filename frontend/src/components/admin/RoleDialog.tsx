import { useState } from "react";
import { AlertTriangle, UserCog } from "lucide-react";
import Dialog from "@/components/ui/Dialog";
import Button from "@/components/ui/Button";
import { ROLE_DIALOG, ROLE_LABEL } from "@/content/admin";
import { updateUserRole } from "@/services/adminService";
import type { AdminUser, AssignableRole } from "@/types/admin";

const ROLES: AssignableRole[] = ["STUDENT", "BK_TEACHER", "ADMIN"];

interface RoleDialogProps {
  user: AdminUser;
  onClose: () => void;
  onSaved: (role: AssignableRole) => void;
}

/** Dialog ubah peran (PATCH /admin/users/:id/role). Wali Kelas belum bisa dipilih. */
export default function RoleDialog({ user, onClose, onSaved }: RoleDialogProps) {
  const initial = ROLES.includes(user.role as AssignableRole) ? (user.role as AssignableRole) : null;
  const [role, setRole] = useState<AssignableRole | null>(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    if (!role || role === user.role) return;
    setSaving(true);
    setError(null);
    try {
      await updateUserRole(user.id, role);
      onSaved(role);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setSaving(false);
    }
  }

  return (
    <Dialog
      title={ROLE_DIALOG.title}
      onClose={onClose}
      busy={saving}
      widthClass="max-w-[480px]"
      icon={
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tint-blue-bg text-tint-blue-fg">
          <UserCog size={24} aria-hidden="true" />
        </span>
      }
    >
      <p className="break-words text-sm leading-relaxed text-prose">{ROLE_DIALOG.intro(user.name, user.email)}</p>

      <fieldset className="mt-4 flex flex-col gap-2">
        <legend className="sr-only">{ROLE_DIALOG.legend}</legend>
        {ROLES.map((r) => (
          <label
            key={r}
            className={`flex cursor-pointer items-start gap-3 rounded-2xl border-[1.5px] p-3.5 transition-colors ${
              role === r ? "border-orbit-1 bg-surface-sky" : "border-rim-soft hover:border-rim-strong"
            }`}
          >
            <input
              type="radio"
              name="role"
              value={r}
              checked={role === r}
              onChange={() => setRole(r)}
              disabled={saving}
              data-autofocus={role === r || (!role && r === "STUDENT") ? true : undefined}
              className="mt-1 h-4 w-4 accent-orbit-1"
            />
            <span>
              <span className="block text-sm font-semibold text-space-2">{ROLE_LABEL[r]}</span>
              <span className="block text-xs leading-relaxed text-prose">{ROLE_DIALOG.hints[r]}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <p className="mt-2 text-xs text-prose-dim">{ROLE_DIALOG.waliNote}</p>

      {role === "ADMIN" && user.role !== "ADMIN" && (
        <p className="mt-3 flex items-start gap-2 rounded-xl bg-tint-amber-bg p-3 text-xs leading-relaxed text-tint-amber-fg">
          <AlertTriangle size={16} aria-hidden="true" className="mt-px shrink-0" />
          {ROLE_DIALOG.warnAdmin}
        </p>
      )}

      {error && (
        <p role="alert" className="mt-3 rounded-xl bg-alert-bg p-3 text-sm text-alert-fg">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button variant="ghost" onClick={onClose} disabled={saving}>
          {ROLE_DIALOG.cancel}
        </Button>
        <Button onClick={save} disabled={saving || !role || role === user.role}>
          {saving ? ROLE_DIALOG.saving : ROLE_DIALOG.save}
        </Button>
      </div>
    </Dialog>
  );
}
