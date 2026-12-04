// Bentuk data portal Admin, persis seperti respons backend-api
// (backend-api/src/controllers/adminController.ts, API_CONTRACT bagian 14 dan 16).

import type { Role } from "./backend";

/** GET /admin/stats → { stats } */
export interface AdminStats {
  totalUsers: number;
  totalStudents: number;
  totalTeachers: number;
  totalUniversities: number;
  totalMajors: number;
  totalTryouts: number;
  totalCompassAnalyses: number;
  totalBkBookings: number;
}

/** Satu akun di GET /admin/users → { users } (tanpa passwordHash). */
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl: string | null;
  mustChangePassword: boolean;
  parentConsentAt: string | null;
  termsAcceptedAt: string | null;
  subscriptionEndsAt: string | null;
  createdAt: string;
  updatedAt: string;
  profile: {
    nickname: string | null;
    schoolName: string | null;
    grade: number | null;
    majorTrack: string | null;
    city: string | null;
    targetPtn: { id: string; name: string } | null;
    targetMajor: { id: string; name: string } | null;
  } | null;
}

/** Peran yang bisa dipilih admin. WALI_KELAS belum ada di backend (API_CONTRACT bagian 15). */
export type AssignableRole = "STUDENT" | "BK_TEACHER" | "ADMIN";

/** PATCH /admin/users/:id/role → { message, user } */
export interface UpdateRoleResponse {
  message: string;
  user: Pick<AdminUser, "id" | "name" | "email" | "role" | "avatarUrl" | "createdAt" | "updatedAt">;
}

/** Isian POST /admin/students dan satu baris POST /admin/students/bulk. */
export interface NewStudentInput {
  name: string;
  email: string;
  schoolName?: string;
  grade?: number;
  city?: string;
  /** Kosong → server membuat password acak. */
  initialPassword?: string;
}

/** POST /admin/students → 201 */
export interface CreateStudentResponse {
  user: { id: string; email: string; name: string; role: Role; mustChangePassword: boolean; createdAt: string };
  /** Hanya dikirim sekali, untuk dibagikan ke siswa. */
  initialPassword: string;
}

/** POST /admin/students/bulk */
export interface BulkCreateResponse {
  created: number;
  skipped: number;
  accounts: { row: number; email: string; initialPassword: string }[];
  errors: { row: number; message: string }[];
}
