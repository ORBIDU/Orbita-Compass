import { useId, useState } from "react";
import { Check, X } from "lucide-react";
import { CONTOH_SOAL as T } from "@/content/landing";
import { CONTAINER, PillButton, PillLink, SectionHead } from "../primitives";
import { useLandingNav } from "../useLandingNav";
import WaveDivider from "../motion/WaveDivider";

const LETTERS = ["A", "B", "C", "D", "E"];

type OptionState = "idle" | "selected" | "correct" | "wrong" | "dim";

const OPTION_STYLE: Record<OptionState, { box: string; letter: string }> = {
  idle: { box: "border-rim bg-white hover:bg-surface-soft cursor-pointer", letter: "bg-surface-soft text-space-1" },
  selected: { box: "border-orbit-1 bg-surface-blue cursor-pointer", letter: "bg-orbit-1 text-white" },
  correct: { box: "border-tint-green-fg bg-tint-green-bg", letter: "bg-tint-green-fg text-white" },
  wrong: { box: "border-alert-fg bg-alert-bg", letter: "bg-alert-fg text-white" },
  dim: { box: "border-rim-soft bg-white opacity-70", letter: "bg-surface-soft text-prose" },
};

/**
 * Preview Latihan Soal di beranda (SPEK bagian 13): satu contoh soal yang bisa
 * dijawab tanpa akun. Kunci dan pembahasan boleh ada di browser karena soal ini
 * memang dibuat untuk umum (content/landing.ts).
 */
export default function ContohSoalSection() {
  const { latihanTo, loggedIn } = useLandingNav();
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const questionId = useId();
  const name = useId();
  const q = T.question;
  const isCorrect = checked && picked === q.answer;
  const feedback = isCorrect ? T.correct : T.wrong(`${LETTERS[q.answer]}. ${q.options[q.answer]}`);

  function stateOf(i: number): OptionState {
    if (!checked) return picked === i ? "selected" : "idle";
    if (i === q.answer) return "correct";
    if (i === picked) return "wrong";
    return "dim";
  }

  function check() {
    if (picked === null) {
      setHint(true);
      return;
    }
    setChecked(true);
  }

  function retry() {
    setPicked(null);
    setChecked(false);
    setHint(false);
  }

  return (
    <section id="contoh-soal" className="relative scroll-mt-16 overflow-x-clip bg-surface-soft pb-[72px] pt-[104px] lg:scroll-mt-20 lg:pb-[120px] lg:pt-[150px]">
      <WaveDivider />
      <div className={`${CONTAINER} relative grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16`}>
        {/* Rata atas: kolom kiri tidak ikut bergeser saat pembahasan muncul. */}
        <div className="flex flex-col gap-7 lg:pt-4">
          <SectionHead kicker={T.kicker} title={T.title} subtitle={T.subtitle} center={false} />
          {latihanTo ? (
            <PillLink to={latihanTo} variant={loggedIn ? "blue" : "sun"} className="h-12 w-full sm:w-auto sm:self-start lg:h-[52px]">
              {loggedIn ? T.ctaSchool : T.ctaGuest}
            </PillLink>
          ) : (
            <p className="text-[15px] leading-[1.6] text-prose">{T.publicNote}</p>
          )}
        </div>

        <div className="flex flex-col gap-5 rounded-card-lg bg-white p-5 shadow-card ring-1 ring-rim-soft sm:p-7 lg:p-8">
          <span className="self-start rounded-full bg-surface-blue px-3 py-1 text-xs font-semibold text-orbit-1">{T.label}</span>
          <p id={questionId} className="text-base font-semibold leading-[1.6] text-space-2 lg:text-lg">
            {q.text}
          </p>

          <fieldset aria-describedby={questionId} className="flex flex-col gap-2.5">
            <legend className="sr-only">{T.optionsLabel}</legend>
            {q.options.map((option, i) => {
              const state = stateOf(i);
              const style = OPTION_STYLE[state];
              return (
                <label
                  key={option}
                  className={`flex min-h-12 items-center gap-3 rounded-2xl border-[1.5px] px-3 py-2 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-orbit-1 has-[:focus-visible]:ring-offset-2 ${style.box}`}
                >
                  <input
                    type="radio"
                    name={name}
                    value={i}
                    aria-label={`${LETTERS[i]}. ${option}`}
                    checked={picked === i}
                    disabled={checked}
                    onChange={() => {
                      setPicked(i);
                      setHint(false);
                    }}
                    className="sr-only"
                  />
                  <span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${style.letter}`}>
                    {LETTERS[i]}
                  </span>
                  <span className="flex-1 text-[15px] font-medium text-space-1">{option}</span>
                  {state === "correct" && <Check size={20} aria-hidden="true" className="shrink-0 text-tint-green-fg" />}
                  {state === "wrong" && <X size={20} aria-hidden="true" className="shrink-0 text-alert-fg" />}
                </label>
              );
            })}
          </fieldset>

          {/* Pengumuman untuk pembaca layar; teks yang terlihat ada di bawah. */}
          <p aria-live="polite" className="sr-only">
            {hint ? T.pickFirst : checked ? feedback : ""}
          </p>
          {hint && <p className="text-sm font-medium text-alert-fg">{T.pickFirst}</p>}
          {checked && (
            <div className="flex flex-col gap-3">
              <p className={`flex items-center gap-2 text-[15px] font-semibold ${isCorrect ? "text-tint-green-fg" : "text-alert-fg"}`}>
                {isCorrect ? <Check size={18} aria-hidden="true" /> : <X size={18} aria-hidden="true" />}
                {feedback}
              </p>
              <div className="flex flex-col gap-1.5 rounded-2xl bg-surface-soft p-4">
                <h3 className="text-sm font-bold text-space-2">{T.explanationTitle}</h3>
                <p className="text-sm leading-[1.65] text-space-1">{q.explanation}</p>
              </div>
            </div>
          )}

          {checked ? (
            <PillButton variant="outline" icon="none" onClick={retry} className="h-12 w-full sm:w-auto sm:self-start">
              {T.retry}
            </PillButton>
          ) : (
            <PillButton variant="blue" icon="none" onClick={check} className="h-12 w-full sm:w-auto sm:self-start">
              {T.check}
            </PillButton>
          )}
        </div>
      </div>
    </section>
  );
}
