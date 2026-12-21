import { Request, Response, NextFunction } from 'express';
import { getAuth } from '../config/auth';

export interface AuthRequest<P = any, ResBody = any, ReqBody = any, ReqQuery = any> extends Request<P, ResBody, ReqBody, ReqQuery> {
  user?: {
    id: string;
    email: string;
    role: string;
  };
  /** Token sesi Better Auth yang sedang dipakai (untuk mencabut sesi lain saat ganti password). */
  sessionToken?: string;
}

/** Teruskan cookie dari Better Auth (masuk, perpanjang sesi, keluar) ke respons Express. */
export function forwardCookies(from: Headers | null | undefined, res: Response) {
  const cookies = from?.getSetCookie?.() ?? [];
  if (cookies.length) res.append('Set-Cookie', cookies);
}

/**
 * Cek sesi Better Auth dari cookie (dulu: JWT di header Authorization).
 * Namanya tetap authenticateToken supaya file route lain tidak perlu diubah.
 * Bentuk req.user sama seperti dulu: { id, email, role }.
 */
export const authenticateToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { auth, fromNodeHeaders } = await getAuth();
    const { headers, response: session } = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
      returnHeaders: true,
    });
    if (!session) {
      return res.status(401).json({ error: 'Invalid or expired token', code: 'INVALID_TOKEN' });
    }
    forwardCookies(headers, res);
    req.user = { id: session.user.id, email: session.user.email, role: String(session.user.role) };
    req.sessionToken = session.session.token;
    next();
  } catch (error) {
    next(error);
  }
};

export const requireRole = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required', code: 'AUTH_REQUIRED' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Kamu tidak memiliki akses ke bagian ini',
        code: 'FORBIDDEN_ROLE'
      });
    }

    next();
  };
};

/** Batas percobaan sederhana per IP (login/daftar), disimpan di memori server. */
export function rateLimit(name: string, max: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    const key = `${name}:${req.ip}`;
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      if (hits.size > 10_000) for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      res.setHeader('Retry-After', Math.ceil((entry.resetAt - now) / 1000));
      return res.status(429).json({ error: 'Too many attempts', code: 'RATE_LIMITED' });
    }
    next();
  };
}
