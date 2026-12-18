import type { KreditFoto } from "@/data/jurusanFoto";
import { FOTO_KREDIT } from "@/content/jurusan";

/** Nama pembuat dan lisensi foto Wikimedia Commons, wajib tampil untuk lisensi CC BY / CC BY-SA. */
export default function FotoKredit({ kredit, className = "" }: { kredit?: KreditFoto; className?: string }) {
  if (!kredit) return null;
  return (
    <a
      href={kredit.halaman}
      target="_blank"
      rel="noopener noreferrer"
      className={`absolute right-2 top-2 z-10 max-w-[70%] truncate rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] text-white/90 backdrop-blur-sm hover:bg-black/60 ${className}`}
    >
      {FOTO_KREDIT(kredit.pembuat, kredit.lisensi)}
    </a>
  );
}
