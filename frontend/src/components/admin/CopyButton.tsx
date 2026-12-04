import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { NEW_STUDENT } from "@/content/admin";

/** Tombol salin ke clipboard dengan tanda "Tersalin" sebentar. */
export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(value).then(() => setCopied(true));
      }}
      aria-label={`${NEW_STUDENT.created.copy} ${label}`}
      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-rim px-3 text-xs font-semibold text-orbit-1 transition-colors hover:bg-surface-sky"
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span aria-live="polite">{copied ? NEW_STUDENT.created.copied : NEW_STUDENT.created.copy}</span>
    </button>
  );
}
