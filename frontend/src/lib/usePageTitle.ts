import { useEffect } from "react";
import { BRAND } from "@/config/brand";
import { IS_SNBP_SITE } from "@/config/site";

/** Nama situs di judul tab: "ORBIDU", atau "ORBIDU Siap SNBP" di siap-snbp.orbidu.com. */
export const SITE_NAME: string = IS_SNBP_SITE ? BRAND.snbpName : BRAND.name;

/** Judul beranda ORBIDU, juga judul sementara selama data halaman belum dimuat. */
export const HOME_TITLE = `${BRAND.name} · ${BRAND.tagline}`;

/** Judul landing Siap SNBP. */
export const SNBP_HOME_TITLE = `${BRAND.snbpName} · ${BRAND.snbpTagline}`;

/**
 * Judul tab browser per halaman: "Action Plan · ORBIDU". `null` atau string
 * kosong (mis. data belum dimuat) → nama situs saja.
 */
export function usePageTitle(title: string | null | undefined): void {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}
