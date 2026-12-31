import { readLocal, writeLocal } from "@/lib/localStore";
import { request } from "./http";

export type StudentStateKey =
  | "action_plan"
  | "beasiswa_saved"
  | "compass_target"
  | "snbp_draft"
  | "assessment_draft"
  | "assessment_answers"
  | "practice_log"
  | "practice_sessions"
  | "tryout_attempts";

interface StudentStateResponse<T> {
  key: StudentStateKey;
  data: T | null;
  updatedAt: string | null;
}

function clearLegacy(legacyKey?: string): void {
  if (!legacyKey) return;
  try {
    localStorage.removeItem(legacyKey);
  } catch {
    /* abaikan jika localStorage diblokir */
  }
}

/**
 * Ambil data per-akun siswa dari database (`/api/v1/student-state/:key`).
 * Jika di database masih kosong tetapi browser lama masih menyimpan data pada
 * `legacyLocalKey`, data tersebut otomatis dipindahkan sekali ke database.
 */
export async function getStudentState<T>(key: StudentStateKey, legacyLocalKey?: string): Promise<T | null> {
  const res = await request<StudentStateResponse<T>>(`/student-state/${encodeURIComponent(key)}`);
  if (res.data !== null) return res.data;

  if (legacyLocalKey) {
    const legacy = readLocal<T>(legacyLocalKey);
    if (legacy !== null) {
      await request<StudentStateResponse<T>>(`/student-state/${encodeURIComponent(key)}`, {
        method: "PUT",
        body: { data: legacy },
      }).catch(() => undefined);
      clearLegacy(legacyLocalKey);
      return legacy;
    }
  }
  return null;
}

/** Simpan (atau hapus bila `data === null`) state siswa langsung ke database. */
export async function saveStudentState<T>(key: StudentStateKey, data: T | null, legacyLocalKey?: string): Promise<void> {
  await request<StudentStateResponse<T>>(`/student-state/${encodeURIComponent(key)}`, {
    method: "PUT",
    body: { data },
  });
  // Bersihkan sisa kunci browser lama agar sumber kebenaran hanya satu (database).
  if (legacyLocalKey) {
    if (data === null) writeLocal(legacyLocalKey, null);
    clearLegacy(legacyLocalKey);
  }
}
