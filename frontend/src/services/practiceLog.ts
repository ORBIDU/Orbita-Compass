import type { PracticeLog } from "@/types/practice";
import { getStudentState } from "./studentStateService";
import { getToken } from "./http";

// Mode dummy: dimuat hanya di cabang USE_MOCK, jadi tidak ikut di build mode backend.
const mock = () => import("@/mocks/practiceMock");

// Penyimpanan riwayat latihan bebas dan tryout. Dipisah dari practiceService
// supaya actionPlanService bisa membacanya tanpa saling impor.
// Mode backend disimpan di database (/api/v1/student-state/practice_log).

export const logKey = (userId: string) => `orbidu_practice_${userId}`;

export async function getPracticeLog(userId: string): Promise<PracticeLog> {
  if (USE_MOCK) return (await mock()).mockGetPracticeLog(getToken());
  return (await getStudentState<PracticeLog>("practice_log", logKey(userId))) ?? { free: [], tryouts: [] };
}
