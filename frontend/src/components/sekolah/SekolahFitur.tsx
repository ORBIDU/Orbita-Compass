import { CheckCircle2, ClipboardCheck, FileSpreadsheet, LayoutDashboard, Sparkles, TriangleAlert, UserRound } from "lucide-react";
import { SEKOLAH_FITUR as T } from "@/content/untukSekolah";
import { CONTAINER } from "@/components/landing/primitives";
import Reveal from "@/components/landing/motion/Reveal";
import DoodleLatar from "@/components/landing/DoodleLatar";
import { BarisFitur, ISI_SAAT_TAMPIL, KartuContoh, KepalaContoh, MUNCUL_SAAT_TAMPIL } from "@/components/landing/ContohTampilan";

/** Kartu contoh agak miring, tegak dan terangkat saat disentuh kursor. */
const MIRING_KIRI = "-rotate-1 transition duration-500 hover:-translate-y-1 hover:rotate-0";
const MIRING_KANAN = "rotate-1 transition duration-500 hover:-translate-y-1 hover:rotate-0";

/** Jeda muncul baris ke-i di kartu contoh. */
const jeda = (i: number, awal = 250) => ({ animationDelay: `${awal + i * 120}ms` });

const TONE = {
  hijau: "bg-tint-green-bg text-tint-green-fg",
  kuning: "bg-tint-amber-soft text-tint-amber-fg",
  merah: "bg-danger/10 text-danger",
} as const;

function Inisial({ nama }: { nama: string }) {
  return (
    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-orbit text-xs font-bold text-white">
      {nama.slice(0, 1)}
    </span>
  );
}

function ContohPantau() {
  const P = T.pantau;
  const persen = Math.round((P.selesai / P.total) * 100);
  return (
    <KartuContoh className={MIRING_KIRI}>
      <KepalaContoh title={P.kartu} />
      <p className="mt-3 text-[13px] text-prose">{P.lengkap(P.selesai, P.total)}</p>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface-track">
        <div className={`h-full rounded-full bg-gradient-orbit-x ${ISI_SAAT_TAMPIL}`} style={{ width: `${persen}%`, animationDelay: "200ms" }} />
      </div>
      <ul className="mt-4 flex flex-col gap-2.5">
        {P.siswa.map((s, i) => (
          <li key={s.nama} className={`flex items-center gap-3 rounded-2xl border border-rim px-3 py-2.5 ${MUNCUL_SAAT_TAMPIL}`} style={jeda(i, 400)}>
            <Inisial nama={s.nama} />
            <span className="flex-1 text-sm font-semibold text-space-2">{s.nama}</span>
            <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${TONE[s.tone]}`}>{s.status}</span>
          </li>
        ))}
      </ul>
    </KartuContoh>
  );
}

function ContohInsight() {
  const I = T.insight;
  return (
    <KartuContoh className={MIRING_KANAN}>
      <KepalaContoh title={I.kartu} />
      <ul className="mt-4 flex flex-col gap-3">
        {I.minat.map((m, i) => (
          <li key={m.label}>
            <span className="flex justify-between text-[13px] font-semibold text-space-2">
              {m.label}
              <span className="tabular-nums text-prose">{m.nilai}</span>
            </span>
            <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-surface-track">
              <span className={`block h-full rounded-full ${i === 0 ? "bg-gradient-sun-x" : "bg-gradient-orbit-x"} ${ISI_SAAT_TAMPIL}`} style={{ width: `${m.nilai}%`, ...jeda(i, 200) }} />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[13px] font-semibold text-prose">{I.cocokLabel}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {I.cocok.map((j, i) => (
          <span key={j} className={`inline-flex items-center gap-1.5 rounded-full bg-cloud px-3 py-1.5 text-[13px] font-semibold text-orbit-1 ${MUNCUL_SAAT_TAMPIL}`} style={jeda(i, 700)}>
            <Sparkles size={13} aria-hidden="true" />
            {j}
          </span>
        ))}
      </div>
    </KartuContoh>
  );
}

function ContohWali() {
  const W = T.wali;
  return (
    <KartuContoh className={MIRING_KIRI}>
      <KepalaContoh title={W.kartu} />
      <div className="mt-4 flex items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-rim-dash bg-surface-soft px-4 py-3.5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tint-green-bg text-tint-green-fg">
          <FileSpreadsheet size={20} aria-hidden="true" />
        </span>
        <span className="min-w-0 truncate text-sm font-semibold text-space-2">{W.file}</span>
      </div>
      <ul className="mt-4 flex flex-col gap-2.5">
        {W.baris.map((b, i) => (
          <li key={b.teks} className={`flex items-center gap-2.5 text-sm text-space-1 ${MUNCUL_SAAT_TAMPIL}`} style={jeda(i, 400)}>
            {b.ok ? (
              <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 text-tint-green-fg" />
            ) : (
              <TriangleAlert size={18} aria-hidden="true" className="shrink-0 text-sun-1" />
            )}
            {b.teks}
          </li>
        ))}
      </ul>
      <span className="mt-5 flex h-11 items-center justify-center rounded-xl bg-gradient-sun-x text-sm font-bold text-space-2 shadow-sun">{W.tombol}</span>
    </KartuContoh>
  );
}

function ContohRencana() {
  const R = T.rencana;
  return (
    <KartuContoh className={MIRING_KANAN}>
      <KepalaContoh title={R.kartu} />
      <ul className="mt-4 flex flex-col gap-3.5">
        {R.siswa.map((s, i) => (
          <li key={s.nama} className="flex items-center gap-3">
            <Inisial nama={s.nama} />
            <span className="flex-1">
              <span className="flex justify-between text-[13px] font-semibold text-space-2">
                {s.nama}
                <span className="tabular-nums text-prose">{s.persen}%</span>
              </span>
              <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-surface-track">
                <span
                  className={`block h-full rounded-full ${s.persen >= 70 ? "bg-tint-green-fg" : s.persen >= 40 ? "bg-sun-2" : "bg-danger"} ${ISI_SAAT_TAMPIL}`}
                  style={{ width: `${s.persen}%`, ...jeda(i) }}
                />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </KartuContoh>
  );
}

/** Empat fitur untuk sekolah, masing-masing dengan contoh tampilan (gaya situs belajar). */
export default function SekolahFitur() {
  return (
    <section aria-labelledby="sekolah-fitur" className="relative isolate overflow-hidden bg-white py-16 lg:py-24">
      <DoodleLatar ubin={8} />
      <div className={CONTAINER}>
        <Reveal className="mx-auto max-w-[760px] text-center">
          <h2 id="sekolah-fitur" className="text-balance text-[30px] font-bold leading-tight text-space-2 sm:text-[38px] lg:text-[46px]">
            {T.titleLead} <span className="bg-gradient-sun-x bg-clip-text text-transparent">{T.titleAccent}</span>
          </h2>
          <p className="mt-3 text-base text-prose lg:text-lg">{T.subtitle}</p>
        </Reveal>
        <div className="mx-auto mt-14 flex max-w-[1080px] flex-col gap-20 lg:mt-20 lg:gap-28">
          <BarisFitur icon={LayoutDashboard} {...T.pantau}>
            <ContohPantau />
          </BarisFitur>
          <BarisFitur icon={UserRound} {...T.insight} balik>
            <ContohInsight />
          </BarisFitur>
          <BarisFitur icon={FileSpreadsheet} {...T.wali}>
            <ContohWali />
          </BarisFitur>
          <BarisFitur icon={ClipboardCheck} {...T.rencana} balik>
            <ContohRencana />
          </BarisFitur>
        </div>
      </div>
    </section>
  );
}
