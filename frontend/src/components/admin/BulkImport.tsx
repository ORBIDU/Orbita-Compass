import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { AlertCircle, CheckCircle2, Download, FileSpreadsheet, Upload } from "lucide-react";
import Button from "@/components/ui/Button";
import { BULK, BULK_SERVER_MESSAGE, NEW_STUDENT } from "@/content/admin";
import { downloadText, toCsv } from "@/lib/csv";
import { MAX_IMPORT_ROWS, readStudentCsv, type ImportRow } from "@/lib/studentImport";
import { createStudentsBulk } from "@/services/adminService";
import type { BulkCreateResponse } from "@/types/admin";

const C = BULK.columns;

/** Hasil server dengan nomor baris dikembalikan ke nomor baris di file. */
interface MappedResult extends BulkCreateResponse {
  accounts: (BulkCreateResponse["accounts"][number] & { name: string })[];
}

/** Impor banyak akun siswa dari CSV (POST /admin/students/bulk). */
export default function BulkImport() {
  const fileRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [rows, setRows] = useState<ImportRow[] | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<MappedResult | null>(null);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  const valid = rows?.filter((r) => r.problems.length === 0) ?? [];
  const invalidCount = (rows?.length ?? 0) - valid.length;

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setFileName(file.name);
    setRows(null);
    setFileError(null);
    setServerError(null);
    try {
      const parsed = readStudentCsv(await file.text());
      if ("rows" in parsed) setRows(parsed.rows);
      else setFileError(parsed.error);
    } catch {
      setFileError(BULK.errors.read);
    }
  }

  async function submit() {
    if (valid.length === 0) return;
    setSending(true);
    setServerError(null);
    try {
      const res = await createStudentsBulk(valid.map((r) => r.input));
      // Server menomori baris kiriman mulai 1; kembalikan ke nomor baris di file.
      const lineOf = (row: number) => valid[row - 1]?.line ?? row;
      setResult({
        ...res,
        accounts: res.accounts.map((a) => ({ ...a, row: lineOf(a.row), name: valid[a.row - 1]?.input.name ?? "" })),
        errors: res.errors.map((x) => ({ row: lineOf(x.row), message: BULK_SERVER_MESSAGE[x.message] ?? x.message })),
      });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : String(err));
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setResult(null);
    setRows(null);
    setFileName(null);
    setFileError(null);
  }

  if (result) {
    const R = BULK.result;
    return (
      <section aria-labelledby="bulk-result-title" className="flex flex-col gap-4 rounded-card border border-rim-soft bg-white p-5 lg:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="bulk-result-title" ref={resultRef} tabIndex={-1} className="mr-2 text-[17px] font-bold text-space-2 outline-none lg:text-lg">
            {R.title}
          </h2>
          <span className="rounded-full bg-tint-green-bg px-2.5 py-0.5 text-xs font-semibold text-tint-green-fg">{R.created(result.created)}</span>
          {result.skipped > 0 && (
            <span className="rounded-full bg-tint-amber-bg px-2.5 py-0.5 text-xs font-semibold text-tint-amber-fg">{R.skipped(result.skipped)}</span>
          )}
        </div>

        {result.accounts.length > 0 && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-space-2">{R.accountsTitle}</p>
              <Button
                variant="outline"
                className="inline-flex items-center gap-2"
                onClick={() =>
                  downloadText(
                    R.downloadFile,
                    toCsv([[C.row, C.name, C.email, "password"], ...result.accounts.map((a) => [a.row, a.name, a.email, a.initialPassword])]),
                  )
                }
              >
                <Download size={16} aria-hidden="true" /> {R.download}
              </Button>
            </div>
            <div className="max-h-[320px] overflow-auto rounded-2xl border border-rim-soft">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="sticky top-0 bg-surface-soft text-xs font-semibold text-prose">
                  <tr>
                    <th scope="col" className="px-4 py-2.5">{C.row}</th>
                    <th scope="col" className="px-4 py-2.5">{C.name}</th>
                    <th scope="col" className="px-4 py-2.5">{C.email}</th>
                    <th scope="col" className="px-4 py-2.5">{NEW_STUDENT.created.password}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rim-soft">
                  {result.accounts.map((a) => (
                    <tr key={a.row}>
                      <td className="px-4 py-2.5 text-prose">{a.row}</td>
                      <td className="px-4 py-2.5 text-space-2">{a.name}</td>
                      <td className="break-all px-4 py-2.5 text-space-2">{a.email}</td>
                      <td className="px-4 py-2.5 font-mono font-semibold text-space-2">{a.initialPassword}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {result.errors.length > 0 && (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-space-2">{R.errorsTitle}</p>
            <ul className="flex flex-col gap-1.5 text-sm">
              {result.errors.map((x) => (
                <li key={`${x.row}-${x.message}`} className="flex gap-2 rounded-xl bg-tint-amber-bg px-3 py-2 text-tint-amber-fg">
                  <span className="font-semibold">{R.rowLabel(x.row)}</span>
                  <span>{x.message}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex justify-end">
          <Button variant="ghost" onClick={reset}>
            {R.again}
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4 rounded-card border border-rim-soft bg-white p-5 lg:p-6">
      <div className="flex flex-col gap-1.5 text-sm leading-relaxed text-prose">
        <p>{BULK.intro}</p>
        <p className="text-xs text-prose-dim">{BULK.excelTip}</p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border-[1.5px] border-dashed border-field-rim bg-surface-soft p-5 sm:flex-row sm:items-center">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-tint-blue-bg text-tint-blue-fg">
          <FileSpreadsheet size={24} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="break-all text-sm font-semibold text-space-2">{fileName ?? BULK.pick}</p>
          <p className="text-xs text-prose">{BULK.pickHint(MAX_IMPORT_ROWS)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            className="inline-flex items-center gap-2"
            onClick={() => downloadText(BULK.templateFile, toCsv(BULK.templateRows))}
          >
            <Download size={16} aria-hidden="true" /> {BULK.template}
          </Button>
          <Button variant={fileName ? "outline" : "primary"} className="inline-flex items-center gap-2" onClick={() => fileRef.current?.click()}>
            <Upload size={16} aria-hidden="true" /> {fileName ? BULK.change : BULK.pick}
          </Button>
          <input ref={fileRef} type="file" accept=".csv,text/csv" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={onFile} />
        </div>
      </div>

      {fileError && (
        <p role="alert" className="flex items-start gap-2 rounded-xl bg-alert-bg p-3 text-sm text-alert-fg">
          <AlertCircle size={17} aria-hidden="true" className="mt-px shrink-0" />
          {fileError}
        </p>
      )}

      {rows && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="mr-2 text-sm font-semibold text-space-2">{BULK.previewTitle(rows.length)}</p>
            <span className="rounded-full bg-tint-green-bg px-2.5 py-0.5 text-xs font-semibold text-tint-green-fg">{BULK.ready(valid.length)}</span>
            {invalidCount > 0 && (
              <span className="rounded-full bg-tint-amber-bg px-2.5 py-0.5 text-xs font-semibold text-tint-amber-fg">{BULK.invalid(invalidCount)}</span>
            )}
          </div>
          <div className="max-h-[360px] overflow-auto rounded-2xl border border-rim-soft">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="sticky top-0 bg-surface-soft text-xs font-semibold text-prose">
                <tr>
                  <th scope="col" className="px-4 py-2.5">{C.row}</th>
                  <th scope="col" className="px-4 py-2.5">{C.name}</th>
                  <th scope="col" className="px-4 py-2.5">{C.email}</th>
                  <th scope="col" className="px-4 py-2.5">{C.school}</th>
                  <th scope="col" className="px-4 py-2.5">{C.grade}</th>
                  <th scope="col" className="px-4 py-2.5">{C.city}</th>
                  <th scope="col" className="px-4 py-2.5">{C.note}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rim-soft">
                {rows.map((r) => {
                  const bad = r.problems.length > 0;
                  return (
                    <tr key={r.line} className={bad ? "bg-tint-amber-soft" : undefined}>
                      <td className="px-4 py-2.5 text-prose">{r.line}</td>
                      <td className="px-4 py-2.5 text-space-2">{r.input.name || "—"}</td>
                      <td className="break-all px-4 py-2.5 text-space-2">{r.input.email || "—"}</td>
                      <td className="px-4 py-2.5 text-prose">{r.input.schoolName ?? "—"}</td>
                      <td className="px-4 py-2.5 text-prose">{r.input.grade ?? "—"}</td>
                      <td className="px-4 py-2.5 text-prose">{r.input.city ?? "—"}</td>
                      <td className="px-4 py-2.5">
                        {bad ? (
                          <span className="text-xs font-medium text-tint-amber-fg">{r.problems.join(", ")}</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-tint-green-fg">
                            <CheckCircle2 size={14} aria-hidden="true" /> {BULK.rowOk}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {serverError && (
            <p role="alert" className="rounded-xl bg-alert-bg p-3 text-sm text-alert-fg">
              {serverError}
            </p>
          )}

          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
            {invalidCount > 0 && <p className="text-xs text-prose sm:mr-auto">{BULK.invalidSkipped}</p>}
            <Button onClick={submit} disabled={sending || valid.length === 0}>
              {sending ? BULK.submitting : BULK.submit(valid.length)}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
