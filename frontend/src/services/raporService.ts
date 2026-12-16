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

/** Nilai rapor (dari sekolah, atau diisi sendiri oleh akun publik) yang sudah disusun per semester. */
export async function getRapor(grade: number, now = new Date()): Promise<RaporData> {
  const { academicRecords } = USE_MOCK
    ? await (await mock()).mockGetRapor(getToken())
    : await request<{ academicRecords: AcademicRecord[] }>("/rapor");
  return buildRapor(academicRecords, grade, now);
}
