// Logo semua kampus (PTN, PTS, kedinasan, luar negeri) dari Wikipedia, nama file = id kampus
// huruf kecil, mis. assets/kampus-logo/u15.webp. Sumber per file: assets/kampus-logo/SUMBER.md.
// Dipisah dari lib/kampusLogo.ts supaya beranda tidak ikut memuat ratusan alamat logo.
import { kampusLogo } from "./kampusLogo";

const FILES = import.meta.glob<string>("../assets/kampus-logo/*.webp", { eager: true, import: "default" });

const BY_ID: Record<string, string> = Object.fromEntries(
  Object.entries(FILES).map(([path, url]) => [path.split("/").pop()!.replace(/\.webp$/, ""), url]),
);

/** URL logo kampus (logo carousel beranda didahulukan), atau undefined kalau belum ada. */
export const logoKampus = (id: string, slug: string): string | undefined => kampusLogo(slug) ?? BY_ID[id.toLowerCase()];
