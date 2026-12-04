// Tiruan endpoint /admin/* untuk mode dummy (backend-api/src/controllers/adminController.ts).
// Hanya dimuat lewat services/adminService.ts di cabang USE_MOCK.

import type {
  AdminStats,
  AdminUser,
  AssignableRole,
  BulkCreateResponse,
  CreateStudentResponse,
  NewStudentInput,
  UpdateRoleResponse,
} from "@/types/admin";
import { ApiError } from "@/services/http";
import { delay } from "@/lib/delay";
import { addStudentAccount, findAccountByEmail, listAccounts, updateAccount, type MockAccount } from "./db";
import { requireAccount } from "./studentMock";
import { MOCK_MAJORS, MOCK_UNIVERSITIES } from "./data/ptn";

const ROLES: AssignableRole[] = ["STUDENT", "BK_TEACHER", "ADMIN"];

/** Sama dengan requireRole("ADMIN") di backend. */
function requireAdmin(token: string | null): MockAccount {
  const account = requireAccount(token);
  if (account.role !== "ADMIN") throw new ApiError(403, "Kamu tidak punya akses ke bagian ini.");
  return account;
}

/** Password acak seperti backend: 8 karakter heksadesimal + "A1!". */
function randomPassword(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("") + "A1!";
}

const blank = (v: string | null | undefined) => (v && v.trim() ? v.trim() : null);

function toAdminUser(a: MockAccount): AdminUser {
  const p = a.profile;
  const ptn = p?.targetPtnId ? MOCK_UNIVERSITIES.find((u) => u.id === p.targetPtnId) : undefined;
  const major = p?.targetMajorId ? MOCK_MAJORS.find((m) => m.id === p.targetMajorId) : undefined;
  return {
    id: a.id,
    name: a.name,
    email: a.email,
    role: a.role,
    avatarUrl: a.avatarUrl,
    mustChangePassword: a.mustChangePassword ?? false,
    parentConsentAt: a.parentConsentAt ?? null,
    termsAcceptedAt: a.termsAcceptedAt ?? null,
    subscriptionEndsAt: null,
    createdAt: a.createdAt,
    updatedAt: a.updatedAt,
    profile: p
      ? {
          nickname: p.nickname ?? null,
          schoolName: blank(p.schoolName),
          grade: p.grade || null,
          majorTrack: blank(p.majorTrack),
          city: blank(p.city),
          targetPtn: ptn ? { id: ptn.id, name: ptn.name } : null,
          targetMajor: major ? { id: major.id, name: major.name } : null,
        }
      : null,
  };
}

/** Tiruan GET /admin/stats. Angka dihitung dari data dummy, bukan karangan. */
export async function mockGetAdminStats(token: string | null): Promise<AdminStats> {
  await delay(300);
  requireAdmin(token);
  const accounts = listAccounts();
  return {
    totalUsers: accounts.length,
    totalStudents: accounts.filter((a) => a.role === "STUDENT").length,
    totalTeachers: accounts.filter((a) => a.role === "BK_TEACHER").length,
    totalUniversities: MOCK_UNIVERSITIES.length,
    totalMajors: MOCK_MAJORS.length,
    totalTryouts: accounts.reduce((n, a) => n + Object.keys(a.tryoutAttempts).length, 0),
    totalCompassAnalyses: accounts.filter((a) => a.compassAnalysis).length,
    // Mode dummy belum punya fitur booking konsultasi BK.
    totalBkBookings: 0,
  };
}

/** Tiruan GET /admin/users (urut terbaru dulu). */
export async function mockGetAdminUsers(token: string | null): Promise<AdminUser[]> {
  await delay(350);
  requireAdmin(token);
  return listAccounts()
    .map(toAdminUser)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Tiruan PATCH /admin/users/:id/role. */
export async function mockUpdateUserRole(token: string | null, id: string, role: AssignableRole): Promise<UpdateRoleResponse> {
  await delay(400);
  requireAdmin(token);
  if (!ROLES.includes(role)) throw new ApiError(400, "Peran tidak dikenal.");
  const updated = updateAccount(id, (a) => {
    a.role = role;
  });
  if (!updated) throw new ApiError(404, "Akun tidak ditemukan.");
  const { name, email, avatarUrl, createdAt, updatedAt } = updated;
  return { message: "User role updated successfully", user: { id, name, email, role, avatarUrl, createdAt, updatedAt } };
}

function createOne(input: NewStudentInput): { account: MockAccount; password: string } {
  const password = input.initialPassword?.trim() || randomPassword();
  const account = addStudentAccount({
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    password,
    schoolName: blank(input.schoolName),
    grade: input.grade ?? null,
    city: blank(input.city),
  });
  return { account, password };
}

/** Tiruan POST /admin/students. */
export async function mockCreateStudent(token: string | null, input: NewStudentInput): Promise<CreateStudentResponse> {
  await delay(600);
  requireAdmin(token);
  if (!input.name?.trim() || !input.email?.trim()) throw new ApiError(400, "Nama dan email wajib diisi.");
  if (findAccountByEmail(input.email)) throw new ApiError(409, "Email ini sudah dipakai akun lain.");
  const { account, password } = createOne(input);
  return {
    user: {
      id: account.id,
      email: account.email,
      name: account.name,
      role: account.role,
      mustChangePassword: true,
      createdAt: account.createdAt,
    },
    initialPassword: password,
  };
}

/** Tiruan POST /admin/students/bulk. Nomor baris dihitung dari 1, sama dengan backend. */
export async function mockCreateStudentsBulk(token: string | null, students: NewStudentInput[]): Promise<BulkCreateResponse> {
  await delay(900);
  requireAdmin(token);
  if (!Array.isArray(students) || students.length === 0) throw new ApiError(400, "Daftar siswa masih kosong.");
  const result: BulkCreateResponse = { created: 0, skipped: 0, accounts: [], errors: [] };
  students.forEach((s, i) => {
    const row = i + 1;
    if (!s.name?.trim() || !s.email?.trim()) {
      result.errors.push({ row, message: "Name and email are required" });
      result.skipped++;
      return;
    }
    if (findAccountByEmail(s.email)) {
      result.errors.push({ row, message: "Email sudah terdaftar" });
      result.skipped++;
      return;
    }
    const { account, password } = createOne(s);
    result.accounts.push({ row, email: account.email, initialPassword: password });
    result.created++;
  });
  return result;
}
