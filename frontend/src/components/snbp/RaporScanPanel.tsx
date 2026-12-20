import { useEffect, useId, useRef, useState } from "react";
import { Camera, Loader2, RefreshCw, ScanLine, Sparkles } from "lucide-react";
import { SNBP_RAPOR_SELF } from "@/content/siapSnbp";
import { FOTO_TIPE, siapkanFoto, type FotoGagal, type FotoSiap } from "@/lib/fotoRapor";
import { scanRaporPhoto, type RaporScanRow } from "@/services/raporService";
import { ApiError } from "@/services/http";

const T = SNBP_RAPOR_SELF.editor.scan;

/**
 * Panel scan foto rapor di dalam isian rapor: pilih/ambil foto, baca nilai pengetahuan,
 * lalu hasilnya diisikan ke tabel di bawah (belum disimpan). Satu panel per semester aktif.
 */
export default function RaporScanPanel({ semester, onResult }: { semester: number; onResult: (rows: RaporScanRow[]) => void }) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [foto, setFoto] = useState<FotoSiap | null>(null);
  const [reading, setReading] = useState(false);
  const [pesan, setPesan] = useState<{ tone: "ok" | "warn" | "error"; text: string; extra?: string } | null>(null);

  // Ganti semester = mulai dari awal; lepas URL pratinjau lama.
  useEffect(() => {
    setFoto(null);
    setPesan(null);
  }, [semester]);
  useEffect(() => () => (foto ? URL.revokeObjectURL(foto.previewUrl) : undefined), [foto]);

  async function pilih(file: File | undefined) {
    if (!file) return;
    setPesan(null);
    try {
      setFoto(await siapkanFoto(file));
    } catch (err) {
      const kode = (err instanceof Error ? err.message : "baca") as FotoGagal;
      setPesan({ tone: "error", text: T.errors[kode] ?? T.errors.baca });
    }
  }

  async function baca() {
    if (!foto) return;
    setReading(true);
    setPesan(null);
    try {
      const hasil = await scanRaporPhoto(semester, foto);
      const rows = hasil.subjects.filter((s) => s.subject.trim() && Number.isFinite(s.score));
      if (!rows.length) {
        setPesan({ tone: "warn", text: T.empty });
        return;
      }
      onResult(rows);
      const ragu = rows.filter((r) => !r.yakin).length;
      setPesan({ tone: ragu ? "warn" : "ok", text: T.done(rows.length), extra: [ragu ? T.doneUnsure(ragu) : null, hasil.catatan].filter(Boolean).join(" ") });
    } catch (err) {
      setPesan({ tone: "error", text: err instanceof ApiError && err.status < 500 ? err.message : T.errors.gagal });
    } finally {
      setReading(false);
    }
  }

  return (
    <section aria-label={T.title} className="relative isolate overflow-hidden rounded-[16px] bg-gradient-navy p-4 text-white sm:p-5">
      <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 -z-10 h-36 w-36 rounded-full border-2 border-white/10" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-14 left-1/4 -z-10 h-32 w-32 rounded-full bg-orbit-2/25 blur-2xl" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {foto ? (
          <img src={foto.previewUrl} alt={T.previewAlt(semester)} className="h-28 w-full rounded-xl object-cover ring-2 ring-white/20 sm:h-24 sm:w-24" />
        ) : (
          <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-sun text-space-2 shadow-sun">
            <ScanLine size={26} />
          </span>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h4 className="flex items-center gap-1.5 text-[15px] font-bold">
            <Sparkles size={15} aria-hidden="true" className="text-sun-2" />
            {T.title}
          </h4>
          <p className="text-[13px] leading-relaxed text-night-sub">{T.body(semester)}</p>
          <p className="text-xs text-night-text">{foto ? T.replaceNote : T.tips}</p>
        </div>
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={FOTO_TIPE.join(",")}
        capture="environment"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          void pilih(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={reading}
          className={`flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition disabled:opacity-60 ${
            foto ? "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15" : "bg-gradient-sun-x text-space-2 shadow-sun hover:brightness-105"
          }`}
        >
          {foto ? <RefreshCw size={16} aria-hidden="true" /> : <Camera size={16} aria-hidden="true" />}
          {foto ? T.change : T.pick}
        </button>
        {foto && (
          <button
            type="button"
            onClick={baca}
            disabled={reading}
            aria-busy={reading}
            className="flex h-11 items-center gap-2 rounded-xl bg-gradient-sun-x px-5 text-sm font-semibold text-space-2 shadow-sun hover:brightness-105 disabled:cursor-wait disabled:opacity-80"
          >
            {reading ? <Loader2 size={16} aria-hidden="true" className="animate-spin" /> : <ScanLine size={16} aria-hidden="true" />}
            {reading ? T.reading : T.read}
          </button>
        )}
      </div>
      <div role="status" aria-live="polite">
        {pesan && (
          <p
            className={`mt-3 rounded-xl px-3 py-2 text-[13px] leading-relaxed ${
              pesan.tone === "ok" ? "bg-tint-green-fg/20 text-white" : pesan.tone === "warn" ? "bg-sun-2/15 text-sun-2" : "bg-alert-fg/25 text-white"
            }`}
          >
            {pesan.text}
            {pesan.extra && <span className="mt-0.5 block text-night-sub">{pesan.extra}</span>}
          </p>
        )}
      </div>
    </section>
  );
}
