import { aiDelay } from "@/lib/delay";
import { MAPEL_WAJIB_XI_XII } from "@/data/mapel";
import type { RaporScanResult } from "@/services/raporService";
import { ApiError } from "@/services/http";

/**
 * Simulasi scan foto rapor untuk mode dummy. Isi foto tidak dibaca: hasilnya nilai
 * contoh 9 mapel wajib supaya alurnya bisa dicoba. Dua angka ditandai "kurang yakin"
 * untuk mencontohkan baris yang perlu dicek siswa. Mode backend memakai POST /rapor/scan.
 */
export async function mockScanRapor(token: string | null, semester: number): Promise<RaporScanResult> {
  await aiDelay();
  if (!token) throw new ApiError(401, "Sesi berakhir. Masuk lagi, ya.");
  const dasar = [88, 86, 84, 87, 85, 82, 90, 89, 91];
  const geser = semester - 1;
  return {
    subjects: MAPEL_WAJIB_XI_XII.map((subject, i) => ({
      subject,
      score: Math.min(100, dasar[i] + ((i + geser) % 3)),
      yakin: i !== 3 && i !== 6,
    })),
    catatan: "Contoh hasil (mode demo). Foto tidak benar-benar dibaca.",
  };
}
