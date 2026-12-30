import { Response } from 'express';
import crypto from 'crypto';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth';
import bcrypt from 'bcryptjs';

// 1. Bulk e-Rapor Excel Import (Paling Efektif & Efisien untuk Banyak Siswa)
export const importExcelRapor = async (req: AuthRequest, res: Response) => {
  try {
    const { schoolData } = req.body; // Array of { studentName, email, nisn, grade, majorTrack, records: [{ semester, subject, score, kkm }] }

    if (!Array.isArray(schoolData) || schoolData.length === 0) {
      return res.status(400).json({ error: 'Payload schoolData must be a non-empty array' });
    }

    let importedStudentsCount = 0;
    let importedRecordsCount = 0;
    const createdAccounts: { email: string; initialPassword: string }[] = [];

    for (const studentItem of schoolData) {
      const rawEmail = studentItem.email || `${studentItem.nisn || crypto.randomBytes(4).toString('hex')}@sekolah.sch.id`;
      const email = String(rawEmail).trim().toLowerCase();
      const studentName = String(studentItem.studentName || '').trim();
      if (!email || !studentName) continue;

      const existing = await prisma.user.findUnique({ where: { email }, include: { profile: true } });
      let user = existing;

      if (!user) {
        const initialPassword = crypto.randomBytes(6).toString('base64url') + '1A';
        const passwordHash = await bcrypt.hash(initialPassword, 10);
        user = await prisma.user.create({
          data: {
            email,
            passwordHash,
            name: studentName,
            role: 'STUDENT',
            accountType: 'SCHOOL',
            mustChangePassword: true,
            profile: {
              create: {
                schoolName: studentItem.schoolName || null,
                grade: studentItem.grade ? Number(studentItem.grade) : null,
                majorTrack: studentItem.majorTrack || null,
                city: studentItem.city || null,
              }
            }
          },
          include: { profile: true }
        });
        createdAccounts.push({ email, initialPassword });
      } else {
        user = await prisma.user.update({
          where: { email },
          data: { name: studentName },
          include: { profile: true }
        });
      }

      if (user.profile && Array.isArray(studentItem.records)) {
        importedStudentsCount++;
        for (const rec of studentItem.records) {
          const semester = Number(rec.semester);
          const score = Number(rec.score);
          const kkm = rec.kkm ? Number(rec.kkm) : 75.0;
          const subject = String(rec.subject || '').trim();
          if (!Number.isInteger(semester) || semester < 1 || semester > 6 || !subject || !Number.isFinite(score) || score < 0 || score > 100) {
            continue;
          }
          await prisma.academicRecord.upsert({
            where: {
              profileId_semester_subject: {
                profileId: user.profile.id,
                semester,
                subject,
              }
            },
            update: { score, kkm },
            create: {
              profileId: user.profile.id,
              semester,
              subject,
              score,
              kkm,
            }
          });
          importedRecordsCount++;
        }
      }
    }

    return res.status(200).json({
      message: 'Bulk e-Rapor Excel import completed successfully',
      importedStudentsCount,
      importedRecordsCount,
      createdAccounts,
    });
  } catch (error: any) {
    console.error('importExcelRapor error:', error);
    return res.status(500).json({ error: 'Failed to process bulk e-Rapor Excel import' });
  }
};

// 2. Individual PDF Rapor Extraction (deprecated — use POST /api/v1/rapor/scan for photo OCR)
export const uploadPdfRapor = async (req: AuthRequest, res: Response) => {
  return res.status(501).json({
    error: 'Scan PDF rapor otomatis belum aktif di server. Gunakan fitur scan foto rapor (/api/v1/rapor/scan), impor Excel, atau input manual.',
    code: 'NOT_IMPLEMENTED',
  });
};
