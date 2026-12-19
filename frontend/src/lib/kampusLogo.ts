// Logo kampus diambil otomatis dari assets/publik/kampus/<slug>.svg|png|webp
// (sumber dan catatan merek: assets/publik/kampus/SUMBER.md).
const LOGO_FILES = import.meta.glob<string>("../assets/publik/kampus/*.{svg,png,webp}", {
  eager: true,
  import: "default",
});

/** Logo per nama file, mis. LOGOS.unsri. */
export const LOGOS: Record<string, string> = Object.fromEntries(
  Object.entries(LOGO_FILES).map(([path, url]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), url]),
);

/** Slug kampus di data tim (/kampus/:slug) → nama file logonya. */
const LOGO_BY_KAMPUS: Record<string, string> = {
  "universitas-sriwijaya": "unsri",
  "universitas-indonesia": "ui",
  "institut-teknologi-bandung": "itb",
  "universitas-gadjah-mada": "ugm",
  "institut-pertanian-bogor": "ipb",
  "institut-teknologi-sepuluh-nopember": "its",
  "universitas-airlangga": "unair",
  "universitas-padjadjaran": "unpad",
  "pkn-stan": "stan",
  "national-university-of-singapore-nus": "nus",
  "nanyang-technological-university-singapore-ntu-singapore": "ntu",
  "the-university-of-melbourne": "unimelb",
};

/** URL logo kampus, atau undefined kalau belum ada filenya. */
export const kampusLogo = (slug: string): string | undefined => LOGOS[LOGO_BY_KAMPUS[slug] ?? slug];

const KATA_UMUM = new Set(["universitas", "institut", "politeknik", "negeri", "uin", "upn", "dan", "di", "teknologi"]);

/** Singkatan untuk kampus tanpa logo, mis. "Politeknik Negeri Jakarta" → "PNJ". */
export function inisialKampus(nama: string): string {
  const kata = nama.replace(/["()]/g, "").split(/\s+/).filter(Boolean);
  const inti = kata.filter((k) => !KATA_UMUM.has(k.toLowerCase()));
  const sumber = (inti.length ? [kata[0], ...inti] : kata).slice(0, 3);
  return sumber.map((k) => k[0].toUpperCase()).join("");
}
