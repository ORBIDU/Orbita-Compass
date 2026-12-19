import { Navigate, useLocation, useSearchParams } from "react-router-dom";
import { ROUTES } from "@/config/navigation";
import JurusanListPage from "@/app/JurusanListPage";
import KampusListPage from "@/app/KampusListPage";

/**
 * Eksplor (/eksplor): satu halaman untuk Eksplor Jurusan dan Eksplor Kampus. Mode
 * dipilih lewat tombol di hero dan disimpan di alamat (?mode=kampus), jadi navbar
 * cukup satu menu dan tautan lama tetap bisa dibagikan.
 */
export default function EksplorPage() {
  const [params] = useSearchParams();
  return params.get("mode") === "kampus" ? <KampusListPage key="kampus" /> : <JurusanListPage key="jurusan" />;
}

/** Alamat lama /jurusan dan /kampus → /eksplor dengan mode yang sesuai (kata kunci ikut dibawa). */
export function KeEksplor({ mode }: { mode: "jurusan" | "kampus" }) {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  if (mode === "kampus") params.set("mode", "kampus");
  const qs = params.toString();
  return <Navigate to={`${ROUTES.eksplor}${qs ? `?${qs}` : ""}`} replace />;
}
