import { useId, useMemo, useRef, useState } from "react";
import { AlertTriangle, Check, Copy, Loader2, Plus, X } from "lucide-react";
import { SNBP_RAPOR_SELF } from "@/content/siapSnbp";
import { SARAN_MAPEL, defaultMapel } from "@/data/mapel";
import { gradeOfSemester, parseScore } from "@/lib/rapor";
import { saveRaporSemester } from "@/services/raporService";
import type { RaporData } from "@/types/analisis";
import { SNBP_SEMESTERS } from "@/lib/snbp";
import { RAPOR_SCAN_TERSEDIA } from "@/services/config";
import RaporScanPanel from "./RaporScanPanel";

const T = SNBP_RAPOR_SELF.editor;

interface Row {
  key: string;
  subject: string;
  score: string;
}

let rowSeq = 0;
const newRow = (subject = "", score = ""): Row => ({ key: `r${++rowSeq}`, subject, score });

/** Isian awal tiap semester: nilai yang sudah tersimpan, atau daftar mapel umum yang masih kosong. */
function initialRows(rapor: RaporData | null): Record<number, Row[]> {
  const rows: Record<number, Row[]> = {};
  for (const sem of SNBP_SEMESTERS) {
    const saved = (rapor?.semesters.find((s) => s.semester === sem)?.subjects ?? []).filter((s) => s.score > 0);
    rows[sem] = saved.length
      ? saved.map((s) => newRow(s.subject, String(s.score).replace(".", ",")))
      : defaultMapel().map((name) => newRow(name));
  }
  return rows;
}

const filledCount = (rows: Row[]) => rows.filter((r) => r.score.trim() !== "").length;
const sameRows = (a: Row[], b: Row[]) =>
  a.length === b.length && a.every((r, i) => r.subject.trim() === b[i].subject.trim() && r.score.trim() === b[i].score.trim());

type RowError = { subject?: string; score?: string };

/** Pesan salah per baris. Semua nilai kosong = semester dikosongkan (boleh). */
function validate(rows: Row[]): RowError[] {
  const allEmpty = rows.every((r) => r.score.trim() === "");
  const seen = new Set<string>();
  return rows.map((r) => {
    const err: RowError = {};
    const name = r.subject.trim();
    const score = parseScore(r.score);
    if (allEmpty) return err;
    if (!name && score !== null) err.subject = T.errors.subjectEmpty;
    if (name) {
      const k = name.toLowerCase();
      if (seen.has(k)) err.subject = T.errors.duplicate;
      seen.add(k);
      if (score === null) err.score = T.errors.scoreEmpty;
    }
    if (Number.isNaN(score)) err.score = T.errors.scoreInvalid;
    return err;
  });
}

/**
 * Isian rapor mandiri untuk akun publik Siap SNBP (API_CONTRACT 19.5): pilih
 * semester 1–5, isi nilai akhir per mapel, lalu simpan per semester.
 */
export default function RaporEditor({ rapor, onSaved, onClose }: { rapor: RaporData | null; onSaved: () => void; onClose: () => void }) {
  const baseId = useId();
  const listId = `${baseId}-mapel`;
  const initial = useMemo(() => initialRows(rapor), [rapor]);
  const [rows, setRows] = useState<Record<number, Row[]>>(initial);
  const [savedRows, setSavedRows] = useState<Record<number, Row[]>>(initial);
  const firstEmpty = SNBP_SEMESTERS.find((s) => filledCount(initial[s]) === 0) ?? SNBP_SEMESTERS[0];
  const [active, setActive] = useState<number>(firstEmpty);
  const [showErrors, setShowErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  // Baris hasil scan yang angkanya kurang jelas; tanda hilang begitu siswa mengubah barisnya.
  const [ragu, setRagu] = useState<Set<string>>(new Set());

  const current = rows[active];
  const errors: RowError[] = showErrors ? validate(current) : current.map(() => ({}));
  const dirty = (sem: number) => !sameRows(rows[sem], savedRows[sem]);
  const prevFilled = [...SNBP_SEMESTERS].reverse().find((s) => s < active && filledCount(rows[s]) > 0);

  function setCurrent(next: Row[]) {
    setRows((r) => ({ ...r, [active]: next }));
    setStatus(null);
  }
  function updateRow(key: string, change: Partial<Row>) {
    setCurrent(current.map((r) => (r.key === key ? { ...r, ...change } : r)));
    if (ragu.has(key)) setRagu((s) => new Set([...s].filter((k) => k !== key)));
  }
  function isiDariScan(hasil: { subject: string; score: number; yakin: boolean }[]) {
    const baru = hasil.map((h) => newRow(h.subject, String(h.score).replace(".", ",")));
    setCurrent(baru);
    setRagu(new Set(baru.filter((_, i) => !hasil[i].yakin).map((r) => r.key)));
    setShowErrors(false);
  }
  function switchTo(sem: number) {
    setActive(sem);
    setRagu(new Set());
    setShowErrors(false);
    setStatus(null);
  }

  async function save() {
    const errs = validate(current);
    if (errs.some((e) => e.subject || e.score)) {
      setShowErrors(true);
      setStatus({ tone: "error", text: T.errors.summary });
      // Fokus ke isian salah pertama.
      requestAnimationFrame(() => listRef.current?.querySelector<HTMLInputElement>("[aria-invalid='true']")?.focus());
      return;
    }
    const subjects = current
      .filter((r) => r.subject.trim() && r.score.trim())
      .map((r) => ({ subject: r.subject.trim(), score: parseScore(r.score) as number }));
    setSaving(true);
    setStatus(null);
    try {
      await saveRaporSemester(active, subjects);
      setSavedRows((s) => ({ ...s, [active]: current }));
      setShowErrors(false);
      setStatus({ tone: "ok", text: T.saved(active) });
      onSaved();
    } catch {
      setStatus({ tone: "error", text: T.errors.save });
    } finally {
      setSaving(false);
    }
  }

  const grade = gradeOfSemester(active);
  const term = active % 2 === 1 ? "Ganjil" : "Genap";

  return (
    <div className="flex flex-col gap-4 sm:rounded-[14px] sm:border sm:border-rim-soft sm:bg-surface-soft sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-[15px] font-bold text-space-2">{T.title}</h3>
          <p className="text-[13px] leading-normal text-prose">{T.honesty}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={T.close}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-prose hover:bg-white"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {/* Pilihan semester: lima tombol, yang aktif ditandai. */}
      <div role="group" aria-label={T.tabsLabel} className="grid grid-cols-5 gap-1.5">
        {SNBP_SEMESTERS.map((sem) => {
          const on = sem === active;
          const filled = filledCount(savedRows[sem]) > 0;
          return (
            <button
              key={sem}
              type="button"
              aria-pressed={on}
              onClick={() => switchTo(sem)}
              className={`relative flex min-h-11 flex-col items-center justify-center rounded-xl px-1 text-[13px] font-semibold transition ${
                on ? "bg-orbit-1 text-white" : "bg-white text-space-1 ring-1 ring-rim-soft hover:ring-orbit-1/40"
              }`}
            >
              {T.tab(sem)}
              {filled && (
                <span className={`flex items-center gap-0.5 text-[10px] font-medium ${on ? "text-night-chip" : "text-tint-green-fg"}`}>
                  <Check size={10} strokeWidth={3} aria-hidden="true" />
                  {T.filled}
                </span>
              )}
              {dirty(sem) && <span className="sr-only">{T.unsaved}</span>}
              {dirty(sem) && <span aria-hidden="true" className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-sun-1" />}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 rounded-[14px] bg-white p-3 ring-1 ring-rim-soft sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-space-2">{T.semesterTitle(active, grade, term)}</h4>
          {prevFilled && (
            <button
              type="button"
              onClick={() => setCurrent(rows[prevFilled].map((r) => newRow(r.subject)))}
              className="flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-[13px] font-semibold text-orbit-1 hover:bg-surface-sky"
            >
              <Copy size={14} aria-hidden="true" />
              {T.copyFrom(prevFilled)}
            </button>
          )}
        </div>

        {RAPOR_SCAN_TERSEDIA && <RaporScanPanel semester={active} onResult={isiDariScan} />}

        {filledCount(savedRows[active]) === 0 && <p className="text-[13px] leading-normal text-prose-dim">{T.emptySemester}</p>}

        <datalist id={listId}>
          {SARAN_MAPEL.map((m) => (
            <option key={m} value={m} />
          ))}
        </datalist>

        <div ref={listRef} className="flex flex-col gap-2">
          <div aria-hidden="true" className="hidden grid-cols-[minmax(0,1fr)_110px_40px] gap-2 px-1 text-xs font-semibold text-prose-dim sm:grid">
            <span>{T.subject}</span>
            <span>{T.score}</span>
          </div>
          {current.map((r, i) => {
            const err: RowError = errors[i] ?? {};
            const subjId = `${baseId}-s-${r.key}`;
            const scoreId = `${baseId}-n-${r.key}`;
            const cek = ragu.has(r.key);
            return (
              <div key={r.key} className="flex flex-col gap-1 border-b border-rim-soft pb-2 last:border-b-0 sm:border-b-0 sm:pb-0">
                {/* HP: nama mapel satu baris penuh, nilai di bawahnya. Layar lebar: satu baris. */}
                <div className="grid grid-cols-[minmax(0,1fr)_40px] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_110px_40px]">
                  <input
                    id={subjId}
                    list={listId}
                    value={r.subject}
                    onChange={(e) => updateRow(r.key, { subject: e.target.value })}
                    placeholder={T.placeholderSubject}
                    aria-label={T.subjectLabel(i + 1)}
                    aria-invalid={err.subject ? true : undefined}
                    aria-describedby={err.subject ? `${subjId}-err` : undefined}
                    className={`order-1 h-11 min-w-0 rounded-xl border-[1.5px] bg-field-bg px-3 text-base text-space-2 placeholder:text-field-hint focus:outline-none focus:ring-2 sm:text-sm ${
                      err.subject ? "border-alert-rim focus:ring-alert-rim/20" : "border-field-rim focus:border-orbit-1 focus:ring-orbit-1/20"
                    }`}
                  />
                  <input
                    id={scoreId}
                    type="text"
                    inputMode="decimal"
                    value={r.score}
                    onChange={(e) => updateRow(r.key, { score: e.target.value })}
                    placeholder={T.placeholderScore}
                    aria-label={T.scoreLabel(r.subject.trim(), i + 1)}
                    aria-invalid={err.score ? true : undefined}
                    aria-describedby={err.score ? `${scoreId}-err` : cek ? `${scoreId}-cek` : undefined}
                    className={`order-3 h-11 w-full min-w-0 max-w-[140px] rounded-xl border-[1.5px] px-3 text-center text-base tabular-nums sm:order-2 sm:max-w-none text-space-2 placeholder:text-field-hint focus:outline-none focus:ring-2 sm:text-sm ${
                      err.score
                        ? "border-alert-rim bg-field-bg focus:ring-alert-rim/20"
                        : cek
                          ? "border-sun-1 bg-sun-2/15 focus:ring-sun-1/30"
                          : "border-field-rim bg-field-bg focus:border-orbit-1 focus:ring-orbit-1/20"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setCurrent(current.filter((x) => x.key !== r.key))}
                    aria-label={T.remove(r.subject.trim())}
                    className="order-2 flex h-10 w-10 items-center justify-center rounded-xl text-prose-dim hover:bg-alert-bg hover:text-alert-fg sm:order-3"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
                {err.subject && (
                  <span id={`${subjId}-err`} className="px-1 text-xs text-alert-fg">
                    {err.subject}
                  </span>
                )}
                {err.score && (
                  <span id={`${scoreId}-err`} className="px-1 text-xs text-alert-fg">
                    {err.score}
                  </span>
                )}
                {!err.score && cek && (
                  <span id={`${scoreId}-cek`} className="flex items-center gap-1 px-1 text-xs font-semibold text-tint-orange-fg">
                    <AlertTriangle size={12} aria-hidden="true" />
                    <span aria-hidden="true">{T.unsure}</span>
                    <span className="sr-only">{T.unsureLabel(r.subject.trim())}</span>
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrent([...current, newRow()])}
            className="flex min-h-10 items-center gap-1.5 rounded-xl border-[1.5px] border-rim bg-white px-3.5 text-[13px] font-semibold text-orbit-1 hover:bg-surface-sky"
          >
            <Plus size={16} aria-hidden="true" />
            {T.add}
          </button>
          {current.length === 0 && (
            <button
              type="button"
              onClick={() => setCurrent(defaultMapel().map((name) => newRow(name)))}
              className="flex min-h-10 items-center rounded-xl px-3 text-[13px] font-semibold text-orbit-1 hover:bg-surface-sky"
            >
              {T.resetDefault}
            </button>
          )}
          {/* Simpan sejajar dengan Tambah mapel supaya tidak makan tempat. */}
          <button
            type="button"
            onClick={save}
            disabled={saving}
            aria-busy={saving}
            aria-label={T.save(active)}
            className="ml-auto flex min-h-10 items-center justify-center gap-2 rounded-xl bg-orbit-1 px-5 text-[13px] font-semibold text-white hover:brightness-95 disabled:cursor-wait disabled:opacity-70"
          >
            {saving && <Loader2 size={16} aria-hidden="true" className="animate-spin" />}
            {saving ? T.saving : T.saveShort}
          </button>
        </div>
        <p role="status" className={`-mt-1 min-h-0 text-[13px] ${status?.tone === "error" ? "text-alert-fg" : "text-tint-green-fg"}`}>
          {status?.text}
        </p>
      </div>

    </div>
  );
}
