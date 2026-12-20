import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Angka yang naik dari 0 ke `target` saat pertama tampil (efek hitung).
 * null → belum ada angka (masih memuat). prefers-reduced-motion → langsung ke target.
 */
export function useCountUp(target: number | null, duration = 1200): number | null {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (target === null) return;
    if (reduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, reduced]);

  return target === null ? null : value;
}
