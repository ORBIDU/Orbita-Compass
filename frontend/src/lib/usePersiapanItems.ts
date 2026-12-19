import { PERSIAPAN_ITEMS, PUBLIC_UJIAN, ROUTES, UJIAN_KEYS, type PersiapanItem } from "@/config/navigation";
import { useAuth } from "@/context/AuthContext";
import { isPublicAccount } from "./account";

/**
 * Pilihan Persiapan untuk pengguna yang sedang masuk. Akun daftar mandiri: ujian yang
 * belum dibuka (di luar PUBLIC_UJIAN, yaitu TKA dan SKD) tampil "Segera hadir".
 */
export function usePersiapanItems(): PersiapanItem[] {
  const { user } = useAuth();
  if (!isPublicAccount(user)) return PERSIAPAN_ITEMS;
  const tertutup = UJIAN_KEYS.filter((u) => !PUBLIC_UJIAN.includes(u)).map((u) => ROUTES.persiapanUjian(u));
  return PERSIAPAN_ITEMS.map((item) => (item.to && tertutup.includes(item.to) ? { ...item, to: null } : item));
}
