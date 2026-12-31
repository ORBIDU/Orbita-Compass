import type { CompassAnalysis, CompassAnalyzeResponse, CompassResultResponse } from "@/types/backend";
import type { CompassTarget } from "@/types/compass";
import { getStudentState, saveStudentState } from "./studentStateService";
import { getToken, request } from "./http";
import { getProfile } from "./studentService";

// Mode dummy: dimuat hanya di cabang USE_MOCK, jadi tidak ikut di build mode backend.
const mock = () => import("@/mocks/compassMock");

/** Hasil analisis Compass terakhir, atau null jika belum pernah dianalisis. */
export async function getCompassResult(): Promise<CompassAnalysis | null> {
  const data = USE_MOCK
    ? await (await mock()).mockGetCompassResult(getToken())
    : await request<CompassResultResponse>("/compass/result");
  return data.analysis;
}

/** Menjalankan analisis Compass baru. Di mode dummy memakan waktu 2–3 detik. */
export async function analyzeCompass(): Promise<CompassAnalysis> {
  const data = USE_MOCK
    ? await (await mock()).mockAnalyzeCompass(getToken())
    : await request<CompassAnalyzeResponse>("/compass/analyze", { method: "POST" });
  return data.analysis;
}

// ─── Target jurusan ──────────────────────────────────────────────────────────
// Target di Compass adalah JURUSAN katalog (mis. Sistem Informasi), berbeda
// dari target prodi di kampus tertentu untuk Siap SNBP (`targetMajorId`).
// Mode backend disimpan di database (/api/v1/student-state/compass_target).

const targetKey = (userId: string) => `orbidu_compass_target_${userId}`;

export async function getTarget(userId: string): Promise<CompassTarget | null> {
  if (USE_MOCK) return (await (await mock()).mockGetTarget(getToken())).target;
  return getStudentState<CompassTarget>("compass_target", targetKey(userId));
}

/** null = hapus target. */
export async function setTarget(userId: string, target: { slug: string | null; name: string } | null): Promise<CompassTarget | null> {
  if (USE_MOCK) return (await (await mock()).mockSetTarget(getToken(), target)).target;
  const next: CompassTarget | null = target ? { ...target, setAt: new Date().toISOString() } : null;
  await saveStudentState("compass_target", next, targetKey(userId));
  return next;
}

// ─── Perlu analisis ulang? ───────────────────────────────────────────────────

/**
 * Waktu terakhir data masukan Compass (tes, prestasi, rapor) berubah.
 * Dipakai untuk mengaktifkan "Perbarui analisis" hanya jika ada data baru,
 * karena setiap analisis AI memakan kuota. Backend belum mengirim nilai ini
 * (API_CONTRACT 9.2), jadi dihitung dari tanggal data di GET /profile;
 * prestasi yang dihapus belum terdeteksi.
 */
export async function getInputsUpdatedAt(): Promise<string | null> {
  if (USE_MOCK) return (await (await mock()).mockGetInputsUpdatedAt(getToken())).inputsUpdatedAt;
  const profile = await getProfile();
  const dates = [
    profile.assessment?.updatedAt,
    ...profile.achievements.map((a) => a.createdAt),
    ...profile.academicRecords.map((r) => r.createdAt),
  ].filter((d): d is string => Boolean(d));
  return dates.length ? dates.reduce((a, b) => (a > b ? a : b)) : null;
}
