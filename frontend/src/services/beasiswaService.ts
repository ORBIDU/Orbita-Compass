import type { Scholarship } from "@/types/beasiswa";
import { SCHOLARSHIP_SAMPLES } from "@/data/beasiswa";
import { delay } from "@/lib/delay";
import { getStudentState, saveStudentState } from "./studentStateService";
import { getToken } from "./http";

// Mode dummy: dimuat hanya di cabang USE_MOCK, jadi tidak ikut di build mode backend.
const mock = () => import("@/mocks/beasiswaMock");

// Katalog beasiswa masih contoh data (diberi label di halaman).
// Daftar beasiswa tersimpan sudah disimpan di database (/api/v1/student-state/beasiswa_saved)
// dengan migrasi otomatis dari localStorage lama.

/** true selama katalog beasiswa masih contoh data. */
export const SCHOLARSHIPS_ARE_SAMPLES = true;

export async function listScholarships(): Promise<Scholarship[]> {
  if (USE_MOCK) return (await (await mock()).mockListScholarships()).scholarships;
  await delay(150);
  return structuredClone(SCHOLARSHIP_SAMPLES);
}

const savedKey = (userId: string) => `orbidu_beasiswa_saved_${userId}`;

export async function getSavedScholarships(userId: string): Promise<string[]> {
  if (USE_MOCK) return (await (await mock()).mockGetSaved(getToken())).ids;
  return (await getStudentState<string[]>("beasiswa_saved", savedKey(userId))) ?? [];
}

/** Simpan atau batalkan simpan satu beasiswa. Mengembalikan daftar terbaru. */
export async function setScholarshipSaved(userId: string, id: string, saved: boolean): Promise<string[]> {
  if (USE_MOCK) return (await (await mock()).mockSetSaved(getToken(), id, saved)).ids;
  const current = (await getStudentState<string[]>("beasiswa_saved", savedKey(userId))) ?? [];
  const rest = current.filter((x) => x !== id);
  const next = saved ? [...rest, id] : rest;
  await saveStudentState("beasiswa_saved", next, savedKey(userId));
  return next;
}
