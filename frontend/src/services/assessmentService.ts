import asesmenJson from "@/data/asesmen.json";
import type { MeUser } from "@/types/backend";
import type { AsesmenAnswers, AsesmenDoc, AsesmenDraft, AssessmentSummary } from "@/types/analisis";
import { scoreAnswers } from "@/lib/asesmen";
import { getStudentState, saveStudentState } from "./studentStateService";
import { getToken, request } from "./http";

// Mode dummy: dimuat hanya di cabang USE_MOCK, jadi tidak ikut di build mode backend.
const mock = () => import("@/mocks/analisisMock");

/** Soal Gambaran Minat Bakat. Masih PLACEHOLDER sampai soal final dari Bu Putri masuk. */
export const ASESMEN = asesmenJson as AsesmenDoc;

// Draft dan jawaban lengkap disimpan di database (/api/v1/student-state/assessment_*).

const draftKey = (userId: string) => `orbidu_asesmen_draft_${userId}`;
const answersKey = (userId: string) => `orbidu_asesmen_answers_${userId}`;

/** Jawaban yang belum dikirim. null = belum pernah mengisi. */
export async function getDraft(userId: string): Promise<AsesmenDraft | null> {
  if (USE_MOCK) return (await mock()).mockGetDraft(getToken());
  return getStudentState<AsesmenDraft>("assessment_draft", draftKey(userId));
}

/** Simpan otomatis jawaban (dipanggil setiap jawaban berubah). */
export async function saveDraft(userId: string, answers: AsesmenAnswers, sectionIndex: number): Promise<AsesmenDraft> {
  if (USE_MOCK) return (await mock()).mockSaveDraft(getToken(), answers, sectionIndex);
  const draft: AsesmenDraft = { answers, sectionIndex, savedAt: new Date().toISOString() };
  await saveStudentState("assessment_draft", draft, draftKey(userId));
  return draft;
}

/**
 * Kirim tes: skor 5 dimensi (aturan SEMENTARA di lib/asesmen.ts) ke
 * POST /assessment. Setelah ini pemanggil menjalankan analisis Compass.
 */
export async function submitAssessment(userId: string, answers: AsesmenAnswers): Promise<void> {
  const scores = scoreAnswers(ASESMEN, answers);
  if (USE_MOCK) {
    await (await mock()).mockSubmitAssessment(getToken(), scores, answers);
    return;
  }
  await request("/assessment", { method: "POST", body: scores });
  await Promise.all([
    saveStudentState("assessment_answers", answers, answersKey(userId)),
    saveStudentState("assessment_draft", null, draftKey(userId)),
  ]);
}

/**
 * Ringkasan tes terbaru dan riwayat kelas sebelumnya. null = belum pernah
 * menyelesaikan tes (atau sedang mengisi ulang setelah naik kelas).
 * Backend belum punya riwayat per kelas (API_CONTRACT 3.2): hanya tes terbaru.
 */
export async function getAssessmentSummary(user: MeUser): Promise<AssessmentSummary | null> {
  if (USE_MOCK) {
    const record = await (await mock()).mockGetAssessmentRecord(getToken());
    return record.latest ? { ...record.latest, previous: record.previous } : null;
  }
  const assessment = user.profile?.assessment;
  if (!assessment || !user.profile) return null;
  return {
    completedAt: assessment.updatedAt,
    grade: user.profile.grade,
    answers: await getStudentState<AsesmenAnswers>("assessment_answers", answersKey(user.id)),
    previous: [],
  };
}
