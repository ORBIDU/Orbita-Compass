import { MEMBER_PATHS } from "@/config/navigation";
import { AUTH_GATE } from "@/content/auth";

/** Bagian alamat tanpa ?query dan #hash. */
const pathOf = (to: string) => to.split(/[?#]/)[0];

/** Awalan halaman wajib login yang cocok dengan alamat ini (mis. "/jurusan" untuk "/jurusan/informatika"). */
function memberPrefix(to: string): string | undefined {
  const path = pathOf(to);
  return MEMBER_PATHS.find((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

/** true → alamat ini halaman situs publik yang wajib login (bukan portal). */
export function isMemberPath(to: string | undefined): boolean {
  return !!to && !!memberPrefix(to);
}

/** Nama fitur untuk catatan di halaman Daftar/Masuk, atau undefined kalau bukan halaman wajib login. */
export function memberFeature(to: string | undefined): string | undefined {
  const prefix = to ? memberPrefix(to) : undefined;
  return prefix ? AUTH_GATE.features[prefix] : undefined;
}
