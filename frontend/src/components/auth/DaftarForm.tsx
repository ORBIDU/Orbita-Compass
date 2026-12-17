import { useRef, useState, type FormEvent } from "react";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/services/http";
import { passwordProblem } from "@/lib/password";
import { AKTIVASI, AUTH_DAFTAR, AUTH_ERRORS, AUTH_FIELDS } from "@/content/auth";
import { SelectField, TextField } from "@/components/ui/FormField";
import { ConsentCheckbox } from "./ActivationForms";
import AuthAlert from "./AuthAlert";
import SubmitButton from "./SubmitButton";
import { compact, emailError } from "./validation";

type Field = "name" | "email" | "password" | "repeat" | "parent" | "terms";
type Errors = Partial<Record<Field, string>>;

const PROBLEM_TEXT = {
  short: AKTIVASI.errors.tooShort,
  mix: AKTIVASI.errors.needMix,
  same: AKTIVASI.errors.sameAsInitial,
};

const GRADE_OPTIONS = [
  { value: "10", label: "Kelas 10" },
  { value: "11", label: "Kelas 11" },
  { value: "12", label: "Kelas 12" },
];

/** Form pendaftaran mandiri siswa: langsung masuk ke portal setelah daftar. */
export default function DaftarForm() {
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [grade, setGrade] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [parent, setParent] = useState(false);
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const inFlight = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const repeatRef = useRef<HTMLInputElement>(null);
  const parentRef = useRef<HTMLInputElement>(null);
  const termsRef = useRef<HTMLInputElement>(null);

  function clearFeedback(field: Field) {
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    setServerError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (inFlight.current) return;
    setServerError(null);

    const problem = password ? passwordProblem(password) : null;
    const found = compact<Errors>({
      name: name.trim() ? undefined : AUTH_DAFTAR.errors.nameEmpty,
      email: emailError(email),
      password: !password ? AUTH_ERRORS.passwordEmpty : problem ? PROBLEM_TEXT[problem] : undefined,
      repeat: password && !problem && repeat !== password ? AKTIVASI.errors.mismatch : undefined,
      parent: parent ? undefined : AKTIVASI.errors.parentEmpty,
      terms: terms ? undefined : AKTIVASI.errors.termsEmpty,
    });
    setErrors(found);

    if (found.name) return nameRef.current?.focus();
    if (found.email) return emailRef.current?.focus();
    if (found.password) return passwordRef.current?.focus();
    if (found.repeat) return repeatRef.current?.focus();
    if (found.parent) return parentRef.current?.focus();
    if (found.terms) return termsRef.current?.focus();

    inFlight.current = true;
    setSubmitting(true);
    try {
      await signup({
        name: name.trim(),
        email: email.trim(),
        password,
        schoolName: schoolName.trim() || undefined,
        grade: grade ? Number(grade) : null,
        city: city.trim() || undefined,
        parentConsent: parent,
        termsAccepted: terms,
      });
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : AUTH_DAFTAR.errors.fallback);
      setSubmitting(false);
      inFlight.current = false;
      if (err instanceof ApiError && err.status === 409) emailRef.current?.focus();
    }
  }

  const F = AUTH_DAFTAR.fields;
  const C = AKTIVASI.consent;
  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
      {serverError && <AuthAlert>{serverError}</AuthAlert>}

      <TextField
        ref={nameRef}
        label={F.name.label}
        name="name"
        autoComplete="name"
        placeholder={F.name.placeholder}
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          clearFeedback("name");
        }}
        error={errors.name}
      />

      <TextField
        ref={emailRef}
        label={AUTH_FIELDS.email.label}
        type="email"
        name="email"
        autoComplete="email"
        inputMode="email"
        placeholder={AUTH_FIELDS.email.placeholder}
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          clearFeedback("email");
        }}
        error={errors.email}
      />

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <TextField
          label={F.schoolName.label}
          name="schoolName"
          placeholder={F.schoolName.placeholder}
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)}
        />
        <SelectField
          label={F.grade.label}
          name="grade"
          placeholder={F.grade.empty}
          options={GRADE_OPTIONS}
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />
      </div>

      <TextField
        label={F.city.label}
        name="city"
        autoComplete="address-level2"
        placeholder={F.city.placeholder}
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <TextField
        ref={passwordRef}
        label={AUTH_FIELDS.password.label}
        type="password"
        name="password"
        autoComplete="new-password"
        placeholder={AKTIVASI.password.nextPlaceholder}
        hint={AKTIVASI.password.nextHint}
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          clearFeedback("password");
        }}
        error={errors.password}
      />

      <TextField
        ref={repeatRef}
        label={F.repeatPassword.label}
        type="password"
        name="repeat-password"
        autoComplete="new-password"
        placeholder={F.repeatPassword.placeholder}
        value={repeat}
        onChange={(e) => {
          setRepeat(e.target.value);
          clearFeedback("repeat");
        }}
        error={errors.repeat}
      />

      <ConsentCheckbox
        inputRef={parentRef}
        checked={parent}
        onChange={(v) => {
          setParent(v);
          clearFeedback("parent");
        }}
        error={errors.parent}
      >
        {C.parent}
      </ConsentCheckbox>

      <ConsentCheckbox
        inputRef={termsRef}
        checked={terms}
        onChange={(v) => {
          setTerms(v);
          clearFeedback("terms");
        }}
        error={errors.terms}
      >
        {C.terms.before}
        <strong className="font-semibold">{C.terms.terms}</strong>
        {C.terms.between}
        <strong className="font-semibold">{C.terms.privacy}</strong>
        {C.terms.after}
      </ConsentCheckbox>

      <SubmitButton loading={submitting} label={AUTH_DAFTAR.submit} loadingLabel={AUTH_DAFTAR.submitting} />
    </form>
  );
}
