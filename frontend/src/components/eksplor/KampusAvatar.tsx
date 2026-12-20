import type { JenisKampus, Kampus } from "@/types/kampus";
import { inisialKampus } from "@/lib/kampusLogo";
import { logoKampus } from "@/lib/kampusLogoSemua";

const WARNA: Record<JenisKampus, string> = {
  "PTN Akademik": "bg-gradient-orbit",
  "PTN Vokasi": "bg-gradient-sun",
  PTKIN: "bg-gradient-navy",
  PTS: "bg-gradient-to-br from-[#7C5CFF] to-[#B07CFF]",
  Kedinasan: "bg-gradient-to-br from-[#0E9F6E] to-[#34C38F]",
  "Luar Negeri": "bg-gradient-to-br from-[#E0457B] to-[#FF8A65]",
};

interface KampusAvatarProps {
  kampus: Pick<Kampus, "id" | "slug" | "nama" | "jenis">;
  className?: string;
}

/** Logo kampus kalau filenya ada, selain itu singkatan nama berwarna sesuai jenis kampus. */
export default function KampusAvatar({ kampus, className = "h-12 w-12 text-sm" }: KampusAvatarProps) {
  const logo = logoKampus(kampus.id, kampus.slug);
  if (logo) {
    return (
      <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-2xl border border-rim bg-white p-1.5 ${className}`}>
        <img src={logo} alt="" loading="lazy" className="h-full w-full object-contain" />
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-2xl font-bold text-white shadow-chip ${WARNA[kampus.jenis]} ${className}`}>
      {inisialKampus(kampus.nama)}
    </span>
  );
}
