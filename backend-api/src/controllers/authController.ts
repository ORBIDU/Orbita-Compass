import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma';
import { credentialHash, getAuth, PASSWORD_MIN, setPassword, syncLegacyPassword } from '../config/auth';
import { AuthRequest, forwardCookies } from '../middleware/auth';

/*
 * Login lewat Better Auth (docs/RENCANA_BETTER_AUTH.md). Tidak ada lagi JWT: sesi dikirim sebagai
 * cookie httpOnly, jadi respons tidak berisi `token`. Alamat dan bentuk respons lain tetap sama.
 */

type UserWithProfile = NonNullable<Awaited<ReturnType<typeof findUserWithProfile>>>;

function findUserWithProfile(id: string) {
  return prisma.user.findUnique({ where: { id }, include: { profile: true } });
}

function publicUser(user: UserWithProfile) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    accountType: user.accountType,
    avatarUrl: user.avatarUrl,
    mustChangePassword: user.mustChangePassword,
    parentConsentAt: user.parentConsentAt,
    termsAcceptedAt: user.termsAcceptedAt,
    createdAt: user.createdAt,
    profile: user.profile,
  };
}

/** Status HTTP dari error Better Auth (APIError), atau null kalau bukan error Better Auth. */
function betterAuthStatus(error: unknown): number | null {
  const status = (error as { statusCode?: unknown } | null)?.statusCode;
  return typeof status === 'number' ? status : null;
}

const validPassword = (password: unknown): password is string =>
  typeof password === 'string' && password.length >= PASSWORD_MIN && /[a-zA-Z]/.test(password) && /\d/.test(password);

// 1. Admin-Only Registration (Contract 1.2 & 14)
// Akun dibuat dengan password awal di kolom lama; dipindah ke Better Auth saat siswa pertama login.
export const register = async (req: AuthRequest, res: Response) => {
  try {
    const { email, password, name, schoolName, grade, city } = req.body;
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!normalizedEmail || !password || !name) {
      return res.status(400).json({ error: 'Email, password, and name are required' });
    }

    const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existingUser) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    // Body role is ignored; default to STUDENT for student registrations (Contract 1.2)
    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        passwordHash,
        name: String(name).trim(),
        role: 'STUDENT',
        accountType: 'SCHOOL',
        mustChangePassword: true,
        profile: {
          create: {
            schoolName: schoolName || null,
            grade: grade ? Number(grade) : null,
            majorTrack: null,
            city: city || null,
          }
        }
      },
      include: { profile: true }
    });

    // Admin tidak ikut login sebagai siswa baru, jadi tidak ada sesi yang dibuat di sini.
    return res.status(201).json({ message: 'Registration successful', user: publicUser(user) });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ error: 'Failed to register user' });
  }
};

// 1b. Public Student Self-Registration (/auth/signup)
export const registerPublic = async (req: Request, res: Response) => {
  try {
    const { email, password, name, schoolName, grade, city, parentConsent, termsAccepted } = req.body;
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const trimmedName = typeof name === 'string' ? name.trim() : '';

    if (!normalizedEmail || !password || !trimmedName) {
      return res.status(400).json({ error: 'Email, password, and name are required' });
    }

    if (!validPassword(password)) {
      return res.status(400).json({ error: 'Password minimal 8 karakter dan mengandung huruf serta angka' });
    }

    const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existingUser) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    const { auth, fromNodeHeaders } = await getAuth();
    // Better Auth membuat User + Account "credential" + sesi (cookie) sekaligus.
    const { headers, response } = await auth.api.signUpEmail({
      body: { email: normalizedEmail, password, name: trimmedName },
      headers: fromNodeHeaders(req.headers),
      returnHeaders: true,
    });

    const parsedGrade = grade ? Number(grade) : null;
    const validGrade = parsedGrade && [10, 11, 12].includes(parsedGrade) ? parsedGrade : null;
    const now = new Date();
    // Persetujuan orang tua/wali tidak lagi diminta (keputusan tim, Des 2026); cukup Syarat & Ketentuan.
    const hasConsents = termsAccepted === true;

    await prisma.user.update({
      where: { id: response.user.id },
      data: {
        role: 'STUDENT',
        accountType: 'PUBLIC',
        mustChangePassword: false,
        parentConsentAt: parentConsent === true ? now : null,
        termsAcceptedAt: hasConsents ? now : null,
        termsVersion: hasConsents ? '2026-10' : null,
        // Profil kosong sudah dibuat hook Better Auth (config/auth.ts), jadi cukup diisi.
        profile: {
          update: {
            schoolName: typeof schoolName === 'string' && schoolName.trim() ? schoolName.trim() : null,
            grade: validGrade,
            city: typeof city === 'string' && city.trim() ? city.trim() : null,
          }
        }
      },
    });

    const user = await findUserWithProfile(response.user.id);
    forwardCookies(headers, res);
    return res.status(201).json({ message: 'Registration successful', user: publicUser(user!) });
  } catch (error) {
    if (betterAuthStatus(error) === 422 || betterAuthStatus(error) === 409) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }
    console.error('Public register error:', error);
    return res.status(500).json({ error: 'Failed to register user' });
  }
};

// 2. Login
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!normalizedEmail || !password || typeof password !== 'string') {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail }, select: { id: true, passwordHash: true } });
    if (!existing) {
      return res.status(401).json({ error: 'Email atau password salah', code: 'INVALID_CREDENTIALS' });
    }
    await syncLegacyPassword(existing.id);

    const credAccount = await prisma.account.findFirst({ where: { userId: existing.id, providerId: 'credential' }, select: { id: true } });
    if (!credAccount) {
      const googleAccount = await prisma.account.findFirst({ where: { userId: existing.id, providerId: 'google' }, select: { id: true } });
      if (googleAccount) {
        return res.status(401).json({ error: 'Akun ini terdaftar lewat Google. Silakan masuk dengan Google.', code: 'GOOGLE_ACCOUNT_ONLY' });
      }
      return res.status(401).json({ error: 'Email atau password salah', code: 'INVALID_CREDENTIALS' });
    }

    const { auth, fromNodeHeaders } = await getAuth();
    const { headers } = await auth.api.signInEmail({
      body: { email: normalizedEmail, password },
      headers: fromNodeHeaders(req.headers),
      returnHeaders: true,
    });

    const user = await findUserWithProfile(existing.id);
    forwardCookies(headers, res);
    return res.json({ message: 'Login successful', user: publicUser(user!) });
  } catch (error) {
    const status = betterAuthStatus(error);
    if (status === 401 || status === 400) {
      return res.status(401).json({ error: 'Email atau password salah', code: 'INVALID_CREDENTIALS' });
    }
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Failed to login' });
  }
};

// 2b. Logout: hapus sesi di server dan cookie di browser.
export const logout = async (req: Request, res: Response) => {
  try {
    const { auth, fromNodeHeaders } = await getAuth();
    const { headers } = await auth.api.signOut({ headers: fromNodeHeaders(req.headers), returnHeaders: true });
    forwardCookies(headers, res);
    return res.status(204).send();
  } catch {
    // Tidak ada sesi pun dianggap sudah keluar.
    return res.status(204).send();
  }
};

// 3. Get Current User (/auth/me - password tidak pernah dikirim, Contract 1.1)
export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        accounts: { select: { providerId: true } },
        profile: {
          include: {
            academicRecords: true,
            achievements: true,
            reflection: true,
            assessment: true,
            targetPtn: true,
            targetMajor: true,
          }
        }
      }
    });

    if (!user) return res.status(404).json({ error: 'User not found', code: 'NOT_FOUND' });

    const { passwordHash, emailVerified: _verified, accounts, ...safeUser } = user;
    const googleLinked = accounts.some((a) => a.providerId === 'google');
    const hasPassword = Boolean(passwordHash) || accounts.some((a) => a.providerId === 'credential');

    return res.json({ user: { ...safeUser, googleLinked, hasPassword } });
  } catch (error) {
    console.error('GetMe error:', error);
    return res.status(500).json({ error: 'Failed to fetch current user' });
  }
};

// 4. Set First Password for Newly Activated Student (Contract 14.2)
export const setFirstPassword = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const { newPassword } = req.body;

    if (!newPassword || typeof newPassword !== 'string' || newPassword.length < PASSWORD_MIN) {
      return res.status(400).json({ error: 'Password minimal 8 karakter', code: 'PASSWORD_TOO_SHORT' });
    }

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (!user.mustChangePassword) {
      return res.status(409).json({ error: 'Password already changed', code: 'PASSWORD_ALREADY_CHANGED' });
    }

    const hash = await credentialHash(user.id);
    if (hash && (await bcrypt.compare(newPassword, hash))) {
      return res.status(400).json({ error: 'New password must differ from the initial password', code: 'PASSWORD_MUST_DIFFER' });
    }

    await setPassword(user.id, newPassword, req.sessionToken);
    await prisma.user.update({ where: { id: user.id }, data: { mustChangePassword: false } });

    return res.status(204).send();
  } catch (error) {
    console.error('setFirstPassword error:', error);
    return res.status(500).json({ error: 'Failed to set first password' });
  }
};

// 5. Parent Consent & Terms Agreement (Contract 2.4)
export const saveConsent = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const { parentConsent, termsAccepted, termsVersion } = req.body;

    // Hanya Syarat & Ketentuan yang wajib; persetujuan orang tua/wali tidak lagi diminta.
    if (!termsAccepted) {
      return res.status(400).json({ error: 'Terms must be accepted', code: 'CONSENT_REQUIRED' });
    }

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const now = new Date();
    await prisma.user.update({
      where: { id: req.user.id },
      data: {
        parentConsentAt: user.parentConsentAt || (parentConsent ? now : null),
        termsAcceptedAt: user.termsAcceptedAt || now,
        termsVersion: termsVersion || '2026-10'
      }
    });

    return res.status(204).send();
  } catch (error) {
    console.error('saveConsent error:', error);
    return res.status(500).json({ error: 'Failed to save consent' });
  }
};

// 6. Regular Change Password (Contract 13.3)
export const changePassword = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword || typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
      return res.status(400).json({ error: 'Current password and new password are required' });
    }

    if (newPassword.length < PASSWORD_MIN) {
      return res.status(400).json({ error: 'Password baru minimal 8 karakter', code: 'PASSWORD_TOO_SHORT' });
    }

    const hash = await credentialHash(req.user.id);
    if (!hash || !(await bcrypt.compare(currentPassword, hash))) {
      return res.status(400).json({ error: 'Password sekarang salah', code: 'INVALID_CURRENT_PASSWORD' });
    }

    if (await bcrypt.compare(newPassword, hash)) {
      return res.status(400).json({ error: 'Password baru tidak boleh sama dengan password lama', code: 'PASSWORD_SAME_AS_OLD' });
    }

    // Sesi di perangkat lain dicabut; sesi yang sedang dipakai tetap jalan.
    await setPassword(req.user.id, newPassword, req.sessionToken);

    return res.status(204).send();
  } catch (error) {
    console.error('changePassword error:', error);
    return res.status(500).json({ error: 'Failed to change password' });
  }
};

// 7. Unlink Google Account (only allowed if user still has a password login method)
export const unlinkGoogle = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const hash = await credentialHash(req.user.id);
    if (!hash) {
      return res.status(400).json({
        error: 'Akun Google tidak bisa dilepas karena akun ini belum memiliki password.',
        code: 'NO_PASSWORD_METHOD'
      });
    }

    await prisma.account.deleteMany({
      where: { userId: req.user.id, providerId: 'google' }
    });

    return res.status(204).send();
  } catch (error) {
    console.error('unlinkGoogle error:', error);
    return res.status(500).json({ error: 'Failed to unlink Google account' });
  }
};
