import type { ExamId, PracticeLog } from "@/types/practice";
import type { CheckedAnswer, PracticeResultView, PracticeSessionView, TryoutReport, TryoutView } from "@/types/soal";
import * as server from "@/data/practiceServer";
import type { PracticeSession, PracticeStore, QuestionKey, QuestionSource, TryoutAttempt } from "@/data/practiceServer";
import type { PlanState } from "@/data/actionPlanEngine";
import { getActionPlan, getPlanSettings, planKey } from "./actionPlanService";
import { logKey } from "./practiceLog";
import { getStudentState, saveStudentState } from "./studentStateService";
import { getToken, request } from "./http";
import { LATIHAN_DARI_SERVER } from "./config";

// Latihan dan tryout (API_CONTRACT 12.5–12.6). Logika penilaian ada di
// data/practiceServer.ts ("server" simulasi) dan dipakai di kedua mode:
// - mode dummy: disimpan di data dummy akun;
// - mode backend: disimpan di browser per akun, sampai endpoint tersedia.
// Halaman hanya menerima soal tanpa kunci (PublicQuestion).

function remoteStore(userId: string): PracticeStore {
  const sessionsKey = `orbidu_sessions_${userId}`;
  const attemptsKey = `orbidu_attempts_${userId}`;
  return {
    now: () => new Date(),
    loadPlan: () => getStudentState<PlanState>("action_plan", planKey(userId)),
    savePlan: (s) => saveStudentState("action_plan", s, planKey(userId)),
    loadLog: async () => (await getStudentState<PracticeLog>("practice_log", logKey(userId))) ?? { free: [], tryouts: [] },
    saveLog: (l) => saveStudentState("practice_log", l, logKey(userId)),
    loadSessions: async () => (await getStudentState<Record<string, PracticeSession>>("practice_sessions", sessionsKey)) ?? {},
    saveSessions: (s) => saveStudentState("practice_sessions", s, sessionsKey),
    loadAttempts: async () => (await getStudentState<Record<string, TryoutAttempt>>("tryout_attempts", attemptsKey)) ?? {},
    saveAttempts: (a) => saveStudentState("tryout_attempts", a, attemptsKey),
    // Status siswa di backend diturunkan dari data backend (studentService).
    markActive: async () => undefined,
    ...(LATIHAN_DARI_SERVER ? { questions: serverQuestions } : {}),
  };
}

/** Nama subtes yang dikirim ke server: SNBT nama lengkap, SKD kode (TWK/TIU/TKP), TKA nama mapel. */
const subtestForServer = (exam: ExamId, subject: string) => (exam === "snbt" ? server.subjectName(exam, subject) : subject);

/** Soal latihan dari backend (API_CONTRACT bagian 22). Kunci hanya datang dari check/submit. */
const serverQuestions: QuestionSource = {
  async draw(exam, subject, count) {
    const r = await request<{ questions: { id: string; question: string; options: string[] }[] }>("/ptn/practice/start", {
      method: "POST",
      body: { category: exam, subtest: subtestForServer(exam, subject), count },
    });
    return r.questions.map((q) => ({ id: q.id, subject, text: q.question, options: q.options }));
  },
  async check(questionId, choice) {
    const r = await request<{ answerIndex: number; explanation: string }>("/ptn/practice/check", { method: "POST", body: { questionId, choice } });
    return { answer: r.answerIndex, explanation: r.explanation };
  },
  async record(exam, questionIds, answers) {
    const r = await request<{ result: { answers: { questionId: string; answerIndex: number; explanation: string }[] } }>("/ptn/practice/submit", {
      method: "POST",
      // Soal yang dilewati dikirim null: tidak dihitung benar dan boleh muncul lagi nanti.
      body: { type: `LATIHAN_${exam.toUpperCase()}`, userAnswers: Object.fromEntries(questionIds.map((id) => [id, answers[id] ?? null])) },
    });
    const keys: Record<string, QuestionKey> = {};
    for (const a of r.result.answers) keys[a.questionId] = { answer: a.answerIndex, explanation: a.explanation };
    return keys;
  },
};

// Mode dummy: dimuat hanya di cabang USE_MOCK, jadi tidak ikut di build mode backend.
const mock = () => import("@/mocks/practiceMock");

async function store(userId: string): Promise<PracticeStore> {
  if (USE_MOCK) return (await mock()).mockPracticeStore(getToken());
  return remoteStore(userId);
}

/** Buka latihan (Action Plan atau sesi latihan bebas yang sudah ada). */
export async function openPractice(userId: string, grade: number, sessionId: string): Promise<PracticeSessionView> {
  // Membaca Action Plan dulu supaya latihan hari ini sudah "dibekukan" dan bisa ditemukan.
  if (!sessionId.startsWith("bebas-")) await getActionPlan(userId, grade);
  return server.getPractice(await store(userId), sessionId);
}

/** Mulai latihan bebas satu subtes/mapel (sesi baru). */
export async function startFreePractice(userId: string, exam: ExamId, subject: string): Promise<PracticeSessionView> {
  return server.startPractice(await store(userId), { exam, subject });
}

/** "Cek jawaban": jawaban dikunci, kunci + pembahasan soal ini saja. */
export async function checkAnswer(userId: string, sessionId: string, questionId: string, choice: number): Promise<CheckedAnswer> {
  return server.checkAnswer(await store(userId), sessionId, questionId, choice);
}

/** Selesaikan latihan: memperbarui Action Plan atau riwayat latihan bebas (satu sumber, practiceService). */
export async function finishPractice(userId: string, sessionId: string): Promise<void> {
  return server.finishPractice(await store(userId), sessionId);
}

export async function getPracticeResult(userId: string, grade: number, sessionId: string): Promise<PracticeResultView> {
  if (!sessionId.startsWith("bebas-")) await getActionPlan(userId, grade);
  return server.practiceResult(await store(userId), sessionId);
}

/** Buka tryout. 403 = paket terkunci, 409 = sudah selesai (arahkan ke laporan). */
export async function openTryout(userId: string, packageId: string): Promise<TryoutView> {
  const settings = await getPlanSettings(userId).catch(() => null);
  return server.openTryout(await store(userId), packageId, settings);
}

export async function saveTryoutAnswer(userId: string, packageId: string, questionId: string, choice: number | null, flagged: boolean): Promise<void> {
  return server.saveTryoutAnswer(await store(userId), packageId, questionId, choice, flagged);
}

/** true = seluruh tryout selesai dan sudah dinilai. */
export async function finishTryoutSection(userId: string, packageId: string): Promise<boolean> {
  return server.finishSection(await store(userId), packageId);
}

export async function getTryoutReport(userId: string, packageId: string): Promise<TryoutReport> {
  return server.tryoutReport(await store(userId), packageId);
}
