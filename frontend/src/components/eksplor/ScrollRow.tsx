import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SCROLL_ROW } from "@/content/kampus";

interface ScrollRowProps {
  /** Kelas wadah gulir (flex, gap, overflow-x-auto, dll.). */
  className: string;
  label: string;
  children: ReactNode;
}

/**
 * Baris kartu yang bisa digeser. Di layar dengan kursor (laptop/komputer) muncul
 * tombol panah kiri/kanan selama masih ada kartu yang tersembunyi, karena menggeser
 * dengan mouse tidak semudah di layar sentuh.
 */
export default function ScrollRow({ className, label, children }: ScrollRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [bisa, setBisa] = useState({ kiri: false, kanan: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cek = () => setBisa({ kiri: el.scrollLeft > 4, kanan: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    cek();
    el.addEventListener("scroll", cek, { passive: true });
    const ro = new ResizeObserver(cek);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", cek);
      ro.disconnect();
    };
  }, []);

  const geser = (arah: 1 | -1) => ref.current?.scrollBy({ left: arah * ref.current.clientWidth * 0.8, behavior: "smooth" });
  const tombol =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-space-2 shadow-lift transition hover:bg-cloud hover:text-orbit-1 [@media(pointer:fine)]:grid";

  return (
    <div className="relative">
      <div ref={ref} role="group" aria-label={label} className={className}>
        {children}
      </div>
      {bisa.kiri && (
        <button type="button" onClick={() => geser(-1)} aria-label={SCROLL_ROW.prev} className={`${tombol} -left-3 sm:-left-5`}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
      )}
      {bisa.kanan && (
        <button type="button" onClick={() => geser(1)} aria-label={SCROLL_ROW.next} className={`${tombol} -right-3 sm:-right-5`}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
