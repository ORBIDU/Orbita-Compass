import type { AcademicRecord } from "@/types/backend";
import type { RaporData } from "@/types/analisis";
import { buildRapor } from "@/lib/rapor";
import { getToken, request } from "./http";

// Mode dummy: dimuat hanya di cabang USE_MOCK, jadi tidak ikut di build mode backend.
const mock = () => import("@/mocks/analisisMock");

/** Satu mapel di isian rapor mandiri. */
export interface RaporInputRow {
  subject: string;
  score: number;
}

/**
 * Akun publik Siap SNBP mengisi rapor sendiri (API_CONTRACT 19.5). Isi
 * semester diganti seluruhnya; daftar kosong menghapus nilai semester itu.
 */
export async function saveRaporSemester(semester: number, subjects: RaporInputRow[]): Promise<void> {
  if (USE_MOCK) {
    await (await mock()).mockSaveRaporSemester(getToken(), semester, subjects);
    return;
  }
  await request(`/rapor/semesters/${semester}`, { method: "PUT", body: { subjects } });
}

/** Satu mapel hasil baca foto rapor. `yakin: false` = angkanya kurang jelas, siswa diminta cek. */
export interface RaporScanRow {
  subject: string;
  score: number;
  yakin: boolean;
}

export interface RaporScanResult {
  subjects: RaporScanRow[];
  /** Catatan dari pembaca foto, mis. "Foto agak miring". null kalau tidak ada. */
  catatan: string | null;
}

/**
 * Baca nilai pengetahuan dari foto rapor satu semester (API_CONTRACT bagian 21).
 * Hasilnya hanya usulan: tidak disimpan sampai siswa mengecek lalu menekan Simpan.
 */
export async function scanRaporPhoto(semester: number, foto: { base64: string; mimeType: string }): Promise<RaporScanResult> {
  if (USE_MOCK) return (await import("@/mocks/raporScanMock")).mockScanRapor(getToken(), semester);
  return request<RaporScanResult>("/rapor/scan", { method: "POST", body: { semester, imageBase64: foto.base64, mimeType: foto.mimeType } });
}

/** Nilai rapor (dari sekolah, atau diisi sendiri oleh akun publik) yang sudah disusun per semester. */
export async function getRapor(grade: number, now = new Date()): Promise<RaporData> {
  const { academicRecords } = USE_MOCK
    ? await (await mock()).mockGetRapor(getToken())
    : await request<{ academicRecords: AcademicRecord[] }>("/rapor");
  return buildRapor(academicRecords, grade, now);
}
