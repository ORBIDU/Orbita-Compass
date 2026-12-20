import { useEffect } from "react";
import { BRAND } from "@/config/brand";

/** Nama situs di judul tab. */
export const SITE_NAME: string = BRAND.name;

/** Judul beranda ORBIDU, juga judul sementara selama data halaman belum dimuat. */
export const HOME_TITLE = `${BRAND.name} · ${BRAND.tagline}`;

/**
 * Judul tab browser per halaman: "Action Plan · ORBIDU". `null` atau string
 * kosong (mis. data belum dimuat) → nama situs saja.
 */
export function usePageTitle(title: string | null | undefined): void {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}
