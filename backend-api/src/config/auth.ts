import { randomUUID } from 'crypto';
import bcrypt from 'bcryptjs';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from './prisma';

/**
 * Login memakai Better Auth (docs/RENCANA_BETTER_AUTH.md), menggantikan JWT.
 *
 * - Sesi disimpan di tabel Session dan dikirim lewat cookie httpOnly, bukan token di localStorage.
 *   Sesi bisa dicabut (keluar, ganti password).
 * - Password tetap bcrypt, jadi hash lama, akun seed, import Excel, dan akun buatan admin tetap cocok.
 * - Endpoint yang dipakai frontend tetap di /api/v1/auth/* (authController.ts); di dalamnya memanggil
 *   auth.api.*. Handler bawaan Better Auth (/api/auth/*) belum dipasang. Pasang nanti saat login
 *   Google atau lupa password dibutuhkan.
 */

const secret = process.env.BETTER_AUTH_SECRET;
if (!secret || secret.length < 32) {
  // Tanpa nilai cadangan: sesi bisa dipalsukan kalau secret ditebak.
  throw new Error('BETTER_AUTH_SECRET wajib diisi di .env (minimal 32 karakter). Contoh: openssl rand -base64 32');
}

/** Alamat frontend yang boleh mengirim cookie (CORS dan trustedOrigins). Dipisah koma. */
export const allowedOrigins: string[] = (process.env.CORS_ORIGINS ?? '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)
  .concat(process.env.NODE_ENV === 'production' ? [] : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5176']);

export const PASSWORD_MIN = 8;

export const auth = betterAuth({
  secret,
  baseURL: process.env.BETTER_AUTH_URL || `http://localhost:${process.env.PORT || 5000}`,
  basePath: '/api/auth',
  trustedOrigins: allowedOrigins,
  database: prismaAdapter(prisma, { provider: 'postgresql' }),
  user: {
    // Kolom User yang sudah ada: avatarUrl dipakai sebagai "image" Better Auth.
    fields: { image: 'avatarUrl' },
    additionalFields: {
      role: { type: 'string', input: false, defaultValue: 'STUDENT' },
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: PASSWORD_MIN,
    password: {
      hash: (password) => bcrypt.hash(password, 10),
      verify: ({ hash, password }) => bcrypt.compare(password, hash),
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 hari, sama dengan token lama
    updateAge: 60 * 60 * 24, // diperpanjang sekali sehari selama masih dipakai
  },
  rateLimit: { enabled: true },
  advanced: {
    cookiePrefix: 'orbidu',
    // UUID dibuat di server (kolom id tabel Better Auth tidak punya nilai bawaan di database).
    database: { generateId: () => randomUUID() },
  },
  telemetry: { enabled: false },
});

/**
 * Akun yang password-nya masih di kolom lama User.passwordHash (seed, import Excel, akun buatan
 * admin, atau data sebelum Better Auth): pindahkan ke Account "credential" lalu kosongkan kolom lama.
 * Kalau Account sudah ada, password-nya ditimpa (berarti password baru diset lewat jalur lama).
 */
export async function syncLegacyPassword(userId: string): Promise<void> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { passwordHash: true } });
  if (!user?.passwordHash) return;
  const hash = user.passwordHash;
  await prisma.$transaction(async (tx) => {
    const existing = await tx.account.findFirst({ where: { userId, providerId: 'credential' } });
    if (existing) {
      await tx.account.update({ where: { id: existing.id }, data: { password: hash } });
    } else {
      await tx.account.create({
        data: { id: randomUUID(), accountId: userId, providerId: 'credential', userId, password: hash },
      });
    }
    await tx.user.update({ where: { id: userId }, data: { passwordHash: null } });
  });
}

/** Hash password akun (Account "credential"), atau null kalau akun tidak punya password. */
export async function credentialHash(userId: string): Promise<string | null> {
  await syncLegacyPassword(userId);
  const account = await prisma.account.findFirst({ where: { userId, providerId: 'credential' } });
  return account?.password ?? null;
}

/** Ganti password akun lalu cabut semua sesi lain (sesi yang sedang dipakai tetap jalan). */
export async function setPassword(userId: string, newPassword: string, keepSessionToken: string | undefined) {
  const hash = await bcrypt.hash(newPassword, 10);
  await prisma.$transaction([
    prisma.account.updateMany({ where: { userId, providerId: 'credential' }, data: { password: hash } }),
    prisma.session.deleteMany({ where: { userId, ...(keepSessionToken ? { NOT: { token: keepSessionToken } } : {}) } }),
  ]);
}
