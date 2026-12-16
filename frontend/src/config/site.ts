// Mode situs: satu aplikasi ORBIDU dengan dua pintu masuk (SPEK_SISWA bagian 12).
//
// - "orbidu": situs utama (beranda ORBIDU, menu lengkap).
// - "snbp":   Siap SNBP publik di siap-snbp.orbidu.com (beranda Siap SNBP).
//
// Mode situs hanya mengubah pintu masuk: beranda, navbar publik, judul tab,
// dan tombol daftar. Menu portal ditentukan oleh jenis akun, bukan alamat.
//
// Untuk mencoba mode SNBP di komputer sendiri: isi VITE_SITE=snbp di .env.

export type SiteMode = "orbidu" | "snbp";

/** Awalan hostname subdomain Siap SNBP, mis. siap-snbp.orbidu.com. */
const SNBP_HOST_PREFIX = "siap-snbp.";

function detectSite(): SiteMode {
  if (import.meta.env.VITE_SITE === "snbp") return "snbp";
  if (typeof window !== "undefined" && window.location.hostname.startsWith(SNBP_HOST_PREFIX)) return "snbp";
  return "orbidu";
}

/** Mode situs yang sedang dibuka. Tidak berubah selama halaman terbuka. */
export const SITE: SiteMode = detectSite();

/** true → dibuka lewat siap-snbp.orbidu.com (atau VITE_SITE=snbp). */
export const IS_SNBP_SITE = SITE === "snbp";
