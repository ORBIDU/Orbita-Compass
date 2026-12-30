import { Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth';

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const profile = await prisma.studentProfile.findUnique({
      where: { userId: req.user.id },
      include: {
        academicRecords: { orderBy: [{ semester: 'asc' }, { subject: 'asc' }] },
        achievements: { orderBy: { createdAt: 'desc' } },
        reflection: true,
        assessment: true,
        targetPtn: true,
        targetMajor: true,
      }
    });

    if (!profile) return res.status(404).json({ error: 'Student profile not found', code: 'PROFILE_NOT_FOUND' });

    return res.json({ profile });
  } catch (error) {
    console.error('getProfile error:', error);
    return res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

// Update Profile - School data is LOCKED for SCHOOL students (Contract 13.2),
// but PUBLIC self-registered students may fill/update grade, schoolName, and city (Contract 19.4).
export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const { schoolName, grade, majorTrack, city, targetPtnId, targetMajorId, nickname } = req.body;
    const isStudent = req.user.role === 'STUDENT';
    const currentUser = isStudent
      ? await prisma.user.findUnique({ where: { id: req.user.id }, select: { accountType: true } })
      : null;
    const canEditSchoolInfo = !isStudent || currentUser?.accountType === 'PUBLIC';

    // Validate target PTN / Major relation when supplied
    if (targetPtnId) {
      const ptn = await prisma.university.findUnique({ where: { id: String(targetPtnId) }, select: { id: true } });
      if (!ptn) return res.status(400).json({ error: 'Kampus target tidak ditemukan' });
    }
    if (targetMajorId) {
      const major = await prisma.major.findUnique({ where: { id: String(targetMajorId) }, select: { id: true, universityId: true } });
      if (!major) return res.status(400).json({ error: 'Program studi target tidak ditemukan' });
      if (targetPtnId && major.universityId !== String(targetPtnId)) {
        return res.status(400).json({ error: 'Program studi tidak sesuai dengan kampus target' });
      }
    }

    const parsedGrade = grade !== undefined && grade !== null && grade !== '' ? Number(grade) : null;
    if (parsedGrade !== null && (!Number.isInteger(parsedGrade) || ![10, 11, 12].includes(parsedGrade))) {
      return res.status(400).json({ error: 'Kelas harus 10, 11, atau 12' });
    }

    // Prepare update data
    const updateData: any = {};
    if (nickname !== undefined) updateData.nickname = nickname ? String(nickname).trim().slice(0, 20) : null;
    if (targetPtnId !== undefined) updateData.targetPtnId = targetPtnId || null;
    if (targetMajorId !== undefined) updateData.targetMajorId = targetMajorId || null;

    if (canEditSchoolInfo) {
      if (schoolName !== undefined) updateData.schoolName = typeof schoolName === 'string' && schoolName.trim() ? schoolName.trim().slice(0, 120) : null;
      if (grade !== undefined) updateData.grade = parsedGrade;
      if (city !== undefined) updateData.city = typeof city === 'string' && city.trim() ? city.trim().slice(0, 80) : null;
      if (!isStudent && majorTrack !== undefined) updateData.majorTrack = majorTrack;
    }

    const profile = await prisma.studentProfile.upsert({
      where: { userId: req.user.id },
      update: updateData,
      create: {
        userId: req.user.id,
        nickname: nickname ? String(nickname).trim().slice(0, 20) : null,
        schoolName: canEditSchoolInfo && typeof schoolName === 'string' && schoolName.trim() ? schoolName.trim().slice(0, 120) : null,
        grade: canEditSchoolInfo ? parsedGrade : null,
        majorTrack: !isStudent ? majorTrack || null : null,
        city: canEditSchoolInfo && typeof city === 'string' && city.trim() ? city.trim().slice(0, 80) : null,
        targetPtnId: targetPtnId || null,
        targetMajorId: targetMajorId || null,
      },
      include: {
        targetPtn: true,
        targetMajor: true
      }
    });

    return res.json({ message: 'Profile updated successfully', profile });
  } catch (error) {
    console.error('updateProfile error:', error);
    return res.status(500).json({ error: 'Failed to update profile' });
  }
};

export const updateNickname = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const { nickname } = req.body;

    const trimmed = nickname ? String(nickname).trim().slice(0, 20) : null;
    const profile = await prisma.studentProfile.upsert({
      where: { userId: req.user.id },
      update: { nickname: trimmed },
      create: {
        userId: req.user.id,
        nickname: trimmed
      }
    });

    return res.json({ nickname: profile.nickname });
  } catch (error) {
    console.error('updateNickname error:', error);
    return res.status(500).json({ error: 'Failed to update nickname' });
  }
};

export const updateAvatar = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const { avatarUrl } = req.body;

    if (avatarUrl !== null && avatarUrl !== undefined && avatarUrl !== '') {
      if (typeof avatarUrl !== 'string') {
        return res.status(400).json({ error: 'Format foto tidak valid' });
      }
      const isSafeDataImage = /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(avatarUrl);
      const isSafeHttpUrl = /^https?:\/\//i.test(avatarUrl);
      if ((!isSafeDataImage && !isSafeHttpUrl) || avatarUrl.length > 3_000_000) {
        return res.status(400).json({ error: 'Foto harus berupa gambar PNG/JPEG/WebP atau tautan HTTP(S) yang valid' });
      }
    }

    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: { avatarUrl: avatarUrl || null }
    });

    return res.json({ avatarUrl: user.avatarUrl });
  } catch (error) {
    console.error('updateAvatar error:', error);
    return res.status(500).json({ error: 'Failed to update avatar' });
  }
};

export const deleteAvatar = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    await prisma.user.update({
      where: { id: req.user.id },
      data: { avatarUrl: null }
    });

    return res.json({ avatarUrl: null });
  } catch (error) {
    console.error('deleteAvatar error:', error);
    return res.status(500).json({ error: 'Failed to delete avatar' });
  }
};

export const getRapor = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const profile = await prisma.studentProfile.findUnique({
      where: { userId: req.user.id },
      include: { academicRecords: { orderBy: [{ semester: 'asc' }, { subject: 'asc' }] } }
    });

    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    return res.json({ academicRecords: profile.academicRecords });
  } catch (error) {
    console.error('getRapor error:', error);
    return res.status(500).json({ error: 'Failed to fetch academic records' });
  }
};

export const saveRapor = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const { records, studentUserId } = req.body;
    const isStaff = req.user.role === 'ADMIN' || req.user.role === 'BK_TEACHER';
    const targetUserId = isStaff && studentUserId ? String(studentUserId) : req.user.id;

    if (!Array.isArray(records)) {
      return res.status(400).json({ error: 'Records must be an array' });
    }

    // Validasi tiap baris nilai rapor (semester 1–6, nilai 0–100)
    const validated: { semester: number; subject: string; score: number; kkm: number }[] = [];
    for (const item of records) {
      const semester = Number(item?.semester);
      const subject = typeof item?.subject === 'string' ? item.subject.trim() : '';
      const score = Number(item?.score);
      const kkm = item?.kkm !== undefined && item?.kkm !== null && item?.kkm !== '' ? Number(item.kkm) : 75.0;
      if (!Number.isInteger(semester) || semester < 1 || semester > 6 || !subject || !Number.isFinite(score) || score < 0 || score > 100 || !Number.isFinite(kkm) || kkm < 0 || kkm > 100) {
        return res.status(400).json({ error: 'Data rapor tidak valid' });
      }
      validated.push({ semester, subject: subject.slice(0, 100), score, kkm });
    }

    const profile = await prisma.studentProfile.findUnique({
      where: { userId: targetUserId }
    });

    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    await prisma.$transaction(
      validated.map((item) =>
        prisma.academicRecord.upsert({
          where: {
            profileId_semester_subject: {
              profileId: profile.id,
              semester: item.semester,
              subject: item.subject,
            }
          },
          update: {
            score: item.score,
            kkm: item.kkm,
          },
          create: {
            profileId: profile.id,
            semester: item.semester,
            subject: item.subject,
            score: item.score,
            kkm: item.kkm,
          }
        })
      )
    );

    const updatedRecords = await prisma.academicRecord.findMany({
      where: { profileId: profile.id },
      orderBy: [{ semester: 'asc' }, { subject: 'asc' }]
    });

    return res.json({ message: 'Rapor records updated successfully', records: updatedRecords });
  } catch (error) {
    console.error('saveRapor error:', error);
    return res.status(500).json({ error: 'Failed to save academic records' });
  }
};

// Replace one semester of academic records for self-registered PUBLIC students (Contract 19.5)
export const saveRaporSemester = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const semester = Number(req.params.semester);
    if (!Number.isInteger(semester) || semester < 1 || semester > 6) {
      return res.status(400).json({ error: 'Semester harus antara 1 sampai 6' });
    }

    const isStudent = req.user.role === 'STUDENT';
    if (isStudent) {
      const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: { accountType: true } });
      if (user?.accountType !== 'PUBLIC') {
        return res.status(403).json({ error: 'Nilai rapor akun sekolah dikelola oleh pihak sekolah', code: 'FORBIDDEN' });
      }
    }

    const { subjects } = req.body;
    if (!Array.isArray(subjects)) {
      return res.status(400).json({ error: 'Subjects must be an array' });
    }

    const dedup = new Map<string, number>();
    for (const row of subjects) {
      const subject = typeof row?.subject === 'string' ? row.subject.trim().slice(0, 100) : '';
      const score = Number(row?.score);
      if (!subject || !Number.isFinite(score) || score < 0 || score > 100) {
        return res.status(400).json({ error: 'Data rapor tidak valid' });
      }
      dedup.set(subject, Math.round(score * 100) / 100);
    }

    const profile = await prisma.studentProfile.upsert({
      where: { userId: req.user.id },
      update: {},
      create: { userId: req.user.id },
      select: { id: true }
    });

    await prisma.$transaction(async (tx) => {
      await tx.academicRecord.deleteMany({ where: { profileId: profile.id, semester } });
      if (dedup.size > 0) {
        await tx.academicRecord.createMany({
          data: Array.from(dedup.entries()).map(([subject, score]) => ({
            profileId: profile.id,
            semester,
            subject,
            score,
            kkm: 75.0
          }))
        });
      }
    });

    const updated = await prisma.academicRecord.findMany({
      where: { profileId: profile.id, semester },
      orderBy: { subject: 'asc' }
    });

    return res.json({ message: 'Rapor semester updated successfully', semester, academicRecords: updated });
  } catch (error) {
    console.error('saveRaporSemester error:', error);
    return res.status(500).json({ error: 'Failed to save semester academic records' });
  }
};

// CRUD Achievements (Prestasi)
export const saveAchievement = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const { title, category, level, year } = req.body;
    if (!title) return res.status(400).json({ error: 'Achievement title is required' });

    const profile = await prisma.studentProfile.findUnique({
      where: { userId: req.user.id }
    });

    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const achievement = await prisma.achievement.create({
      data: {
        profileId: profile.id,
        title,
        category: category || 'Academic',
        level: level || 'National',
        year: year ? Number(year) : new Date().getFullYear(),
      }
    });

    return res.status(201).json({ message: 'Achievement added successfully', achievement });
  } catch (error) {
    console.error('saveAchievement error:', error);
    return res.status(500).json({ error: 'Failed to save achievement' });
  }
};

// Delete Achievement with Ownership Validation (Contract 1.4)
export const deleteAchievement = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });
    const { id } = req.params;

    const achievement = await prisma.achievement.findUnique({
      where: { id },
      include: { profile: true }
    });

    if (!achievement || achievement.profile.userId !== req.user.id) {
      return res.status(404).json({ error: 'Achievement not found or unauthorized' });
    }

    await prisma.achievement.delete({
      where: { id }
    });

    return res.json({ message: 'Achievement deleted successfully' });
  } catch (error) {
    console.error('deleteAchievement error:', error);
    return res.status(500).json({ error: 'Failed to delete achievement' });
  }
};

// CRUD Assessment (Minat Bakat) - Preserve 0 scores, do NOT convert 0 to 70 (Contract 3.4)
export const saveAssessment = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const { technology, research, creativity, leadership, communication } = req.body;

    const profile = await prisma.studentProfile.findUnique({
      where: { userId: req.user.id }
    });

    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const parseScore = (val: any) => {
      if (val === undefined || val === null || val === '') return 70.0;
      const num = Number(val);
      return Math.max(0, Math.min(100, isNaN(num) ? 70.0 : num));
    };

    const assessment = await prisma.assessment.upsert({
      where: { profileId: profile.id },
      update: {
        technology: parseScore(technology),
        research: parseScore(research),
        creativity: parseScore(creativity),
        leadership: parseScore(leadership),
        communication: parseScore(communication),
      },
      create: {
        profileId: profile.id,
        technology: parseScore(technology),
        research: parseScore(research),
        creativity: parseScore(creativity),
        leadership: parseScore(leadership),
        communication: parseScore(communication),
      }
    });

    return res.json({ message: 'Assessment updated successfully', assessment });
  } catch (error) {
    console.error('saveAssessment error:', error);
    return res.status(500).json({ error: 'Failed to save assessment' });
  }
};
