import { Link } from "react-router-dom";
import { Check, KeyRound, Trophy } from "lucide-react";
import { ROUTES } from "@/config/navigation";
import { AKUN } from "@/content/profil";

interface AccountCardProps {
  email: string;
  canChangePassword: boolean;
  hasPassword?: boolean;
  onChangePassword: () => void;
  /** Fitur tautkan akun Google (tampil jika GOOGLE_LOGIN_READY). */
  google?: {
    linked: boolean;
    loading: boolean;
    canUnlink: boolean;
    onLink: () => void;
    onUnlink: () => void;
  };
  /** Pintasan di bawah kartu; bawaan ke Analisis Potensi (akun sekolah). */
  shortcut?: { to: string; title: string; body: string };
}

/** Akun ORBIDU: email akun, ganti password, tautkan Google, dan pintasan ke Analisis Potensi. */
export default function AccountCard({
  email,
  canChangePassword,
  hasPassword = true,
  onChangePassword,
  google,
  shortcut = { to: ROUTES.analisisPotensi, title: AKUN.shortcutTitle, body: AKUN.shortcutBody },
}: AccountCardProps) {
  return (
    <>
      <section aria-labelledby="pf-akun" className="flex flex-col gap-3.5 rounded-card border border-rim-soft bg-white p-5 shadow-card sm:px-6">
        <h2 id="pf-akun" className="flex items-center gap-2.5 text-[17px] font-bold text-space-2">
          <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-orbit text-white shadow-card">
            <KeyRound size={17} />
          </span>
          {AKUN.title}
        </h2>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-prose-dim">{AKUN.email}</span>
          <span className="break-all text-sm font-medium text-space-2">{email}</span>
          <span className="text-xs text-prose-dim">{AKUN.emailHint}</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex flex-col gap-0.5">
            <span className="text-xs text-prose-dim">{AKUN.password}</span>
            <span aria-hidden="true" className="text-sm font-medium tracking-[2px] text-space-2">
              {hasPassword ? "••••••••" : "—"}
            </span>
          </span>
          <button
            type="button"
            onClick={onChangePassword}
            disabled={!canChangePassword}
            aria-haspopup="dialog"
            aria-describedby={canChangePassword ? undefined : "pf-pw-note"}
            className="h-10 rounded-[10px] border-[1.5px] border-rim bg-white px-3.5 text-[13px] font-semibold text-orbit-1 hover:bg-surface-sky disabled:cursor-not-allowed disabled:text-field-hint disabled:hover:bg-white"
          >
            {AKUN.change}
          </button>
        </div>
        {!canChangePassword && (
          <p id="pf-pw-note" className="text-xs leading-normal text-prose-dim">
            {hasPassword ? AKUN.changeUnavailable : AKUN.noPasswordNote}
          </p>
        )}
        {google && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rim-soft pt-3.5">
            <span className="flex flex-col gap-0.5">
              <span className="text-xs text-prose-dim">{AKUN.googleLabel}</span>
              <span className="flex items-center gap-1.5 text-sm font-medium text-space-2">
                {google.linked ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-tint-green-bg px-2.5 py-0.5 text-xs font-semibold text-tint-green-fg">
                    <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                    {AKUN.googleConnected}
                  </span>
                ) : (
                  <span className="text-xs text-prose-dim">{AKUN.googleNotConnected}</span>
                )}
              </span>
              <span className="text-xs text-prose-dim">{AKUN.googleHint}</span>
            </span>
            {google.linked ? (
              google.canUnlink && (
                <button
                  type="button"
                  onClick={google.onUnlink}
                  disabled={google.loading}
                  className="h-10 rounded-[10px] border-[1.5px] border-rim bg-white px-3.5 text-[13px] font-semibold text-prose hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {google.loading ? AKUN.googleUnlinking : AKUN.googleUnlink}
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={google.onLink}
                disabled={google.loading}
                className="h-10 rounded-[10px] border-[1.5px] border-rim bg-white px-3.5 text-[13px] font-semibold text-orbit-1 hover:bg-surface-sky disabled:cursor-not-allowed disabled:opacity-60"
              >
                {google.loading ? AKUN.googleConnecting : AKUN.googleConnect}
              </button>
            )}
          </div>
        )}
      </section>

      <Link
        to={shortcut.to}
        className="group flex items-center gap-3.5 rounded-[18px] border border-sun-2/40 bg-gradient-to-r from-sun-2/10 to-white px-[18px] py-4 text-space-2 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-sun text-space-2 shadow-sun">
          <Trophy size={20} strokeWidth={1.9} aria-hidden="true" />
        </span>
        <span className="flex flex-1 flex-col">
          <span className="text-sm font-semibold">{shortcut.title}</span>
          <span className="text-xs text-prose">{shortcut.body}</span>
        </span>
      </Link>
    </>
  );
}
