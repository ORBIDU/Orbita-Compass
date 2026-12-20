// Menyiapkan foto rapor sebelum dikirim untuk dibaca (scan rapor, API_CONTRACT bagian 21).
// Foto HP biasanya 3–8 MB; diperkecil dulu ke sisi terpanjang 1600 px (JPEG) supaya
// unggahan ringan tapi angka di tabel masih terbaca.

export const FOTO_TIPE = ["image/jpeg", "image/png", "image/webp"];
/** Batas ukuran file asli sebelum diperkecil. */
export const FOTO_MAKS_BYTE = 15 * 1024 * 1024;
const SISI_MAKS = 1600;

export interface FotoSiap {
  /** Isi JPEG dalam base64 tanpa awalan "data:". */
  base64: string;
  mimeType: "image/jpeg";
  /** URL sementara untuk pratinjau; lepaskan dengan URL.revokeObjectURL saat tidak dipakai. */
  previewUrl: string;
}

export type FotoGagal = "tipe" | "ukuran" | "baca";

export async function siapkanFoto(file: File): Promise<FotoSiap> {
  if (!FOTO_TIPE.includes(file.type)) throw new Error("tipe" satisfies FotoGagal);
  if (file.size > FOTO_MAKS_BYTE) throw new Error("ukuran" satisfies FotoGagal);
  const previewUrl = URL.createObjectURL(file);
  try {
    const img = await muatGambar(previewUrl);
    const skala = Math.min(1, SISI_MAKS / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * skala);
    canvas.height = Math.round(img.naturalHeight * skala);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("baca" satisfies FotoGagal);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    return { base64: dataUrl.slice(dataUrl.indexOf(",") + 1), mimeType: "image/jpeg", previewUrl };
  } catch (err) {
    URL.revokeObjectURL(previewUrl);
    throw err instanceof Error && ["tipe", "ukuran", "baca"].includes(err.message) ? err : new Error("baca" satisfies FotoGagal);
  }
}

function muatGambar(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("baca" satisfies FotoGagal));
    img.src = src;
  });
}
