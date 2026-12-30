import type { PrismaClient } from '@prisma/client';

/** Akun siswa contoh (dipakai seed.ts dan seed-demo-siswa.ts). */
export const DEMO_SISWA_EMAIL = 'siswa@orbidu.id';

/** Buat akun siswa contoh beserta profil lengkapnya kalau belum ada. Akun yang sudah ada tidak diubah. */
export async function upsertDemoSiswa(prisma: PrismaClient, passwordHash: string) {
  const ui = await prisma.university.findFirst({ where: { code: '311' } });
  const csUI = await prisma.major.findFirst({ where: { ...(ui ? { universityId: ui.id } : {}), name: { contains: 'Komputer' } } });

  return prisma.user.upsert({
    where: { email: DEMO_SISWA_EMAIL },
    update: {},
    create: {
      email: DEMO_SISWA_EMAIL,
      passwordHash,
      name: 'Ahmad Rizki',
      role: 'STUDENT',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      profile: {
        create: {
          schoolName: 'SMA Negeri 1 Jakarta',
          grade: 12,
          majorTrack: 'IPA',
          city: 'Jakarta Pusat',
          targetPtnId: ui?.id,
          targetMajorId: csUI?.id,
          assessment: {
            create: { technology: 88, research: 82, creativity: 75, leadership: 70, communication: 78 }
          },
          reflection: {
            create: {
              interests: JSON.stringify(['Software Engineering', 'AI & Machine Learning', 'Robotics']),
              careerGoals: JSON.stringify(['AI Engineer', 'Technology Entrepreneur']),
              motivation: 'Ingin menciptakan solusi teknologi cerdas untuk pendidikan Indonesia.'
            }
          },
          academicRecords: {
            create: [
              { semester: 1, subject: 'Matematika Wajib', score: 88, kkm: 75 },
              { semester: 1, subject: 'Fisika', score: 85, kkm: 75 },
              { semester: 1, subject: 'Bahasa Indonesia', score: 90, kkm: 75 },
              { semester: 2, subject: 'Matematika Wajib', score: 90, kkm: 75 },
              { semester: 2, subject: 'Fisika', score: 89, kkm: 75 },
              { semester: 3, subject: 'Matematika Wajib', score: 92, kkm: 75 },
              { semester: 3, subject: 'Fisika', score: 91, kkm: 75 },
              { semester: 4, subject: 'Matematika Wajib', score: 94, kkm: 75 },
              { semester: 4, subject: 'Fisika', score: 93, kkm: 75 },
              { semester: 5, subject: 'Matematika Wajib', score: 95, kkm: 75 },
              { semester: 5, subject: 'Fisika', score: 94, kkm: 75 },
            ]
          },
          achievements: {
            create: [
              { title: 'Juara 1 Olimpiade Sains Nasional (OSN) Komputer', category: 'Academic', level: 'National', year: 2025 },
              { title: 'Juara 2 Hackathon Pelajar SMA Se-DKI Jakarta', category: 'Academic', level: 'Province', year: 2025 }
            ]
          }
        }
      }
    }
  });
}
