import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, KeyRound } from "lucide-react";
import Button, { ButtonLink } from "@/components/ui/Button";
import { SelectField, TextField } from "@/components/ui/FormField";
import CopyButton from "@/components/admin/CopyButton";
import { ROUTES } from "@/config/navigation";
import { NEW_STUDENT } from "@/content/admin";
import { isEmail } from "@/lib/adminUsers";
import { passwordProblem } from "@/lib/password";
import { formatKelas } from "@/lib/user";
import { createStudent } from "@/services/adminService";
import type { CreateStudentResponse } from "@/types/admin";

const F = NEW_STUDENT.form;
const E = NEW_STUDENT.errors;
const GRADE_OPTIONS = [{ value: "", label: F.gradeEmpty }, ...[10, 11, 12].map((g) => ({ value: String(g), label: formatKelas(g) }))];
const EMPTY = { name: "", email: "", schoolName: "", grade: "", city: "", password: "" };
type Values = typeof EMPTY;

function validate(v: Values): Partial<Record<keyof Values, string>> {
  const errors: Partial<Record<keyof Values, string>> = {};
  if (!v.name.trim()) errors.name = E.name;
  if (!v.email.trim()) errors.email = E.email;
  else if (!isEmail(v.email)) errors.email = E.emailFormat;
  const pw = v.password && passwordProblem(v.password);
  if (pw === "short") errors.password = E.passwordShort;
  else if (pw === "mix") errors.password = E.passwordMix;
  return errors;
}

/** Form satu akun siswa (POST /admin/students), lalu password awal tampil sekali. */
export default function NewStudentForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState<CreateStudentResponse | null>(null);
  const createdHeading = useRef<HTMLHeadingElement>(null);
  // Fokus pindah ke hasil supaya pembaca layar langsung mendengar akun sudah dibuat.
  useEffect(() => {
    if (created) createdHeading.current?.focus();
  }, [created]);

  const set = (key: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`student-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setSaving(true);
    setServerError(null);
    try {
      const result = await createStudent({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        schoolName: values.schoolName.trim() || undefined,
        grade: values.grade ? Number(values.grade) : undefined,
        city: values.city.trim() || undefined,
        initialPassword: values.password || undefined,
      });
      setCreated(result);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  }

  if (created) {
    const C = NEW_STUDENT.created;
    return (
      <section aria-labelledby="created-title" className="flex flex-col gap-4 rounded-card border border-rim-soft bg-white p-5 lg:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-tint-green-bg text-tint-green-fg">
            <CheckCircle2 size={22} aria-hidden="true" />
          </span>
          <div>
            <h2 id="created-title" tabIndex={-1} ref={createdHeading} className="text-[17px] font-bold text-space-2 outline-none lg:text-lg">
              {C.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-prose">{C.body(created.user.name)}</p>
          </div>
        </div>
        <dl className="flex flex-col gap-2 rounded-2xl bg-surface-soft p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <dt className="text-xs text-prose">{C.email}</dt>
              <dd className="break-all font-semibold text-space-2">{created.user.email}</dd>
            </div>
            <CopyButton value={created.user.email} label={C.email} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rim-soft pt-2">
            <div className="min-w-0">
              <dt className="flex items-center gap-1.5 text-xs text-prose">
                <KeyRound size={13} aria-hidden="true" /> {C.password}
              </dt>
              <dd className="break-all font-mono text-base font-semibold text-space-2">{created.initialPassword}</dd>
            </div>
            <CopyButton value={created.initialPassword} label={C.password} />
          </div>
        </dl>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <ButtonLink to={ROUTES.adminPengguna} variant="ghost">
            {C.toUsers}
          </ButtonLink>
          <Button
            onClick={() => {
              setCreated(null);
              setValues(EMPTY);
            }}
          >
            {C.another}
          </Button>
        </div>
      </section>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4 rounded-card border border-rim-soft bg-white p-5 lg:p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField id="student-name" label={F.name} placeholder={F.namePlaceholder} value={values.name} onChange={set("name")} error={errors.name} autoComplete="off" />
        <TextField id="student-email" type="email" label={F.email} placeholder={F.emailPlaceholder} value={values.email} onChange={set("email")} error={errors.email} autoComplete="off" />
        <TextField id="student-schoolName" label={F.school} placeholder={F.schoolPlaceholder} value={values.schoolName} onChange={set("schoolName")} />
        <SelectField id="student-grade" label={F.grade} options={GRADE_OPTIONS} value={values.grade} onChange={set("grade")} />
        <TextField id="student-city" label={F.city} placeholder={F.cityPlaceholder} value={values.city} onChange={set("city")} />
        <TextField
          id="student-password"
          type="password"
          label={F.password}
          hint={F.passwordHint}
          value={values.password}
          onChange={set("password")}
          error={errors.password}
          autoComplete="new-password"
        />
      </div>
      {serverError && (
        <p role="alert" className="rounded-xl bg-alert-bg p-3 text-sm text-alert-fg">
          {serverError}
        </p>
      )}
      <div className="flex justify-end">
        <Button type="submit" disabled={saving} className="w-full sm:w-auto">
          {saving ? F.submitting : F.submit}
        </Button>
      </div>
    </form>
  );
}
