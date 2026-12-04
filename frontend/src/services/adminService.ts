import type {
  AdminStats,
  AdminUser,
  AssignableRole,
  BulkCreateResponse,
  CreateStudentResponse,
  NewStudentInput,
  UpdateRoleResponse,
} from "@/types/admin";
import { getToken, request } from "./http";

// Portal Admin (API_CONTRACT bagian 14 dan 16). Semua endpoint /admin/* wajib
// login sebagai ADMIN. Mode dummy: dimuat hanya di cabang USE_MOCK.
const mock = () => import("@/mocks/adminMock");

export async function getAdminStats(): Promise<AdminStats> {
  if (USE_MOCK) return (await mock()).mockGetAdminStats(getToken());
  const { stats } = await request<{ stats: AdminStats }>("/admin/stats");
  return stats;
}

export async function getAdminUsers(): Promise<AdminUser[]> {
  if (USE_MOCK) return (await mock()).mockGetAdminUsers(getToken());
  const { users } = await request<{ users: AdminUser[] }>("/admin/users");
  return users;
}

export async function updateUserRole(id: string, role: AssignableRole): Promise<UpdateRoleResponse> {
  if (USE_MOCK) return (await mock()).mockUpdateUserRole(getToken(), id, role);
  return request<UpdateRoleResponse>(`/admin/users/${encodeURIComponent(id)}/role`, { method: "PATCH", body: { role } });
}

export async function createStudent(input: NewStudentInput): Promise<CreateStudentResponse> {
  if (USE_MOCK) return (await mock()).mockCreateStudent(getToken(), input);
  return request<CreateStudentResponse>("/admin/students", { method: "POST", body: input });
}

export async function createStudentsBulk(students: NewStudentInput[]): Promise<BulkCreateResponse> {
  if (USE_MOCK) return (await mock()).mockCreateStudentsBulk(getToken(), students);
  return request<BulkCreateResponse>("/admin/students/bulk", { method: "POST", body: { students } });
}
