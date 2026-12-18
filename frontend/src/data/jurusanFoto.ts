// Foto sampul jurusan dari Wikimedia Commons (lisensi bebas), nama file = slug jurusan,
// mis. assets/jurusan-foto/informatika.webp. Pembuat dan lisensi tiap foto:
// data/jurusanFotoKredit.json, ditampilkan di foto lewat FotoKredit (wajib untuk CC BY / CC BY-SA).
// Sementara, dipakai juga di mode backend sampai katalog jurusan (API_CONTRACT 6.1) punya imageUrl.
import KREDIT from "./jurusanFotoKredit.json";

export interface KreditFoto {
  pembuat: string;
  lisensi: string;
  halaman: string;
}

export const KREDIT_FOTO: Record<string, KreditFoto> = KREDIT;

const FILES = import.meta.glob<string>("../assets/jurusan-foto/*.webp", { eager: true, import: "default" });

export const FOTO_JURUSAN: Record<string, string> = Object.fromEntries(
  Object.entries(FILES).map(([path, url]) => [path.split("/").pop()!.replace(/\.webp$/, ""), url]),
);
