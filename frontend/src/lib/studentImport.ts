import { BULK } from "@/content/admin";
import { isEmail } from "@/lib/adminUsers";
import { passwordProblem } from "@/lib/password";
import { parseCsv } from "@/lib/csv";
import type { NewStudentInput } from "@/types/admin";

/** Batas baris per impor supaya satu permintaan tidak terlalu berat. */
export const MAX_IMPORT_ROWS = 500;

/** Nama kolom yang dikenali (huruf kecil, tanpa spasi/garis bawah). */
const COLUMN_ALIASES: Record<keyof NewStudentInput, string[]> = {
  name: ["nama", "name", "namalengkap", "namasiswa"],
  email: ["email", "e-mail", "surel"],
  schoolName: ["sekolah", "schoolname", "school", "namasekolah", "asalsekolah"],
  grade: ["kelas", "grade"],
  city: ["kota", "city", "kabupatenkota"],
  initialPassword: ["password", "initialpassword", "passwordawal", "katasandi"],
};

const norm = (s: string) => s.trim().toLowerCase().replace(/[\s_]+/g, "");
const ROMAN: Record<string, number> = { x: 10, xi: 11, xii: 12 };

export interface ImportRow {
  /** Nomor baris di file (judul kolom = baris 1). */
  line: number;
  input: NewStudentInput;
  /** Masalah yang harus diperbaiki; kosong = siap dikirim. */
  problems: string[];
}

export type ImportResult = { ok: true; rows: ImportRow[] } | { ok: false; error: string };

/** "10", "X", "Kelas XI" → 10/11/12; kosong → undefined; lainnya → NaN. */
function parseGrade(raw: string): number | undefined {
  const v = raw.trim().toLowerCase().replace(/^kelas\s*/, "");
  if (!v) return undefined;
  if (v in ROMAN) return ROMAN[v];
  const n = Number(v);
  return n === 10 || n === 11 || n === 12 ? n : NaN;
}

/** Membaca file CSV akun siswa dan memeriksa tiap baris sebelum dikirim. */
export function readStudentCsv(text: string): ImportResult {
  const table = parseCsv(text);
  if (table.length < 2) return { ok: false, error: BULK.errors.empty };

  const header = table[0].map(norm);
  const index = Object.fromEntries(
    (Object.keys(COLUMN_ALIASES) as (keyof NewStudentInput)[]).map((key) => [
      key,
      header.findIndex((h) => COLUMN_ALIASES[key].includes(h)),
    ]),
  ) as Record<keyof NewStudentInput, number>;
  if (index.name < 0 || index.email < 0) return { ok: false, error: BULK.errors.noColumns };

  const body = table.slice(1);
  if (body.length > MAX_IMPORT_ROWS) return { ok: false, error: BULK.errors.tooMany(MAX_IMPORT_ROWS) };

  const cell = (r: string[], key: keyof NewStudentInput) => (index[key] >= 0 ? (r[index[key]] ?? "").trim() : "");
  const seen = new Map<string, number>();

  const rows = body.map((r, i): ImportRow => {
    const line = i + 2;
    const problems: string[] = [];
    const name = cell(r, "name");
    const email = cell(r, "email").toLowerCase();
    const grade = parseGrade(cell(r, "grade"));
    const password = cell(r, "initialPassword");

    if (!name) problems.push(BULK.errors.name);
    if (!email) problems.push(BULK.errors.email);
    else if (!isEmail(email)) problems.push(BULK.errors.emailFormat);
    else if (seen.has(email)) problems.push(BULK.errors.duplicate(seen.get(email)!));
    else seen.set(email, line);
    if (Number.isNaN(grade)) problems.push(BULK.errors.grade);
    if (password && passwordProblem(password)) problems.push(BULK.errors.password);

    const input: NewStudentInput = { name, email };
    const schoolName = cell(r, "schoolName");
    const city = cell(r, "city");
    if (schoolName) input.schoolName = schoolName;
    if (city) input.city = city;
    if (grade !== undefined && !Number.isNaN(grade)) input.grade = grade;
    if (password) input.initialPassword = password;
    return { line, input, problems };
  });

  return { ok: true, rows };
}
