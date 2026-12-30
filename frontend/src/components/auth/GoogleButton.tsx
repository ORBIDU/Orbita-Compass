import { useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { AUTH_GOOGLE } from "@/content/auth";
import { useAuth } from "@/context/AuthContext";
import { GOOGLE_LOGIN_READY, saveConsents, startGoogleRedirect } from "@/services/authService";
import AuthAlert from "./AuthAlert";

/** Logo "G" Google (warna resmi), sebagai gambar dekoratif. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-5 w-5 shrink-0">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/**
 * Tombol "Lanjut dengan Google" di Masuk dan Daftar. Secara bawaan menampilkan
 * garis "atau pakai email" di bawahnya; di halaman Daftar (`hideDivider`), garis
 * pemisah ditaruh setelah kotak centang persetujuan bersama agar dipakai oleh
 * pendaftaran Google maupun form email sekaligus.
 */
export default function GoogleButton({
  consentAccepted = false,
  onBeforeClick,
  hideDivider = false,
}: {
  consentAccepted?: boolean;
  onBeforeClick?: () => boolean;
  hideDivider?: boolean;
}) {
  const { loginWithGoogle, refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const inFlight = useRef(false);

  if (!GOOGLE_LOGIN_READY) return null;

  async function handleClick() {
    if (inFlight.current) return;
    if (onBeforeClick && !onBeforeClick()) return;
    inFlight.current = true;
    setLoading(true);
    setError(false);
    try {
      if (USE_MOCK) {
        const me = await loginWithGoogle("demo-google-id-token");
        if (consentAccepted && me.termsAcceptedAt === null) {
          await saveConsents({ terms: true });
          await refreshUser();
        }
      } else {
        await startGoogleRedirect({ consentAccepted });
      }
    } catch {
      setError(true);
      setLoading(false);
      inFlight.current = false;
    }
  }

  return (
    <div className="flex flex-col gap-3.5">
      {error && <AuthAlert>{AUTH_GOOGLE.error}</AuthAlert>}
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        aria-busy={loading}
        className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border-[1.5px] border-field-rim bg-white px-4 text-[15px] font-semibold text-space-2 transition hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orbit-2 disabled:cursor-wait disabled:opacity-70"
      >
        {loading ? <Loader2 size={20} aria-hidden="true" className="animate-spin text-prose" /> : <GoogleMark />}
        {loading ? AUTH_GOOGLE.loading : AUTH_GOOGLE.button}
      </button>
      {USE_MOCK && <p className="-mt-2 text-center text-xs text-prose-dim">{AUTH_GOOGLE.demoNote}</p>}
      {!hideDivider && (
        <div className="flex items-center gap-3 text-xs font-medium text-prose-dim" aria-hidden="true">
          <span className="h-px flex-1 bg-rim-soft" />
          {AUTH_GOOGLE.divider}
          <span className="h-px flex-1 bg-rim-soft" />
        </div>
      )}
    </div>
  );
}
