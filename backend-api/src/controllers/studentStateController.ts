import { Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth';

const ALLOWED_STATE_KEYS = new Map<string, number>([
  ['action_plan', 512 * 1024],
  ['beasiswa_saved', 64 * 1024],
  ['compass_target', 16 * 1024],
  ['snbp_draft', 64 * 1024],
  ['assessment_draft', 128 * 1024],
  ['assessment_answers', 128 * 1024],
  ['practice_log', 512 * 1024],
  ['practice_sessions', 1024 * 1024],
  ['tryout_attempts', 1024 * 1024],
]);

function resolveAllowedKey(rawKey: string | undefined): { key: string; maxBytes: number } | null {
  const key = String(rawKey ?? '').trim();
  const maxBytes = ALLOWED_STATE_KEYS.get(key);
  if (!maxBytes) return null;
  return { key, maxBytes };
}

export const getStudentState = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const entry = resolveAllowedKey(req.params.key);
    if (!entry) return res.status(400).json({ error: 'Kunci data tidak valid.', code: 'INVALID_STATE_KEY' });

    const row = await prisma.studentState.findUnique({
      where: { userId_key: { userId: req.user.id, key: entry.key } },
      select: { key: true, data: true, updatedAt: true },
    });

    return res.json({
      key: entry.key,
      data: row?.data ?? null,
      updatedAt: row?.updatedAt ?? null,
    });
  } catch (error) {
    console.error('getStudentState error:', error);
    return res.status(500).json({ error: 'Gagal memuat data siswa.' });
  }
};

export const putStudentState = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const entry = resolveAllowedKey(req.params.key);
    if (!entry) return res.status(400).json({ error: 'Kunci data tidak valid.', code: 'INVALID_STATE_KEY' });

    const data = req.body?.data;
    if (data === undefined) {
      return res.status(400).json({ error: 'Field data wajib diisi.', code: 'INVALID_STATE_DATA' });
    }

    if (data === null) {
      await prisma.studentState.deleteMany({
        where: { userId: req.user.id, key: entry.key },
      });
      return res.json({ key: entry.key, data: null, updatedAt: null });
    }

    const serialized = JSON.stringify(data);
    if (!serialized || Buffer.byteLength(serialized, 'utf8') > entry.maxBytes) {
      return res.status(413).json({ error: 'Ukuran data melebihi batas.', code: 'STATE_TOO_LARGE' });
    }

    const saved = await prisma.studentState.upsert({
      where: { userId_key: { userId: req.user.id, key: entry.key } },
      create: { userId: req.user.id, key: entry.key, data },
      update: { data },
      select: { key: true, data: true, updatedAt: true },
    });

    return res.json(saved);
  } catch (error) {
    console.error('putStudentState error:', error);
    return res.status(500).json({ error: 'Gagal menyimpan data siswa.' });
  }
};

export const deleteStudentState = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const entry = resolveAllowedKey(req.params.key);
    if (!entry) return res.status(400).json({ error: 'Kunci data tidak valid.', code: 'INVALID_STATE_KEY' });

    await prisma.studentState.deleteMany({
      where: { userId: req.user.id, key: entry.key },
    });

    return res.json({ key: entry.key, data: null });
  } catch (error) {
    console.error('deleteStudentState error:', error);
    return res.status(500).json({ error: 'Gagal menghapus data siswa.' });
  }
};
