import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { scrapeAndSeedAll146Ptns } from './scrape_all_146_ptn';
import { upsertDemoSiswa } from './demoSiswa';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Official Full Ingestion of ALL 146 PTNs in Indonesia...');

  // 1. Execute Full Ingestion of ALL 146 Official PTNs (76 Akademik, 44 Vokasi, 26 PTKIN)
  await scrapeAndSeedAll146Ptns();

  // Fetch UGM for demo profiles (UI untuk siswa@orbidu.id ada di demoSiswa.ts)
  const ugm = await prisma.university.findFirst({ where: { code: '361' } });
  const manUGM = await prisma.major.findFirst({ where: { ...(ugm ? { universityId: ugm.id } : {}), name: { contains: 'Manajemen' } } });

  const passwordHash = await bcrypt.hash('password123', 10);

  // 2. Seed Demo Accounts
  const student = await upsertDemoSiswa(prisma, passwordHash);

  const bkTeacher = await prisma.user.upsert({
    where: { email: 'gurubk@orbidu.id' },
    update: {},
    create: {
      email: 'gurubk@orbidu.id',
      passwordHash,
      name: 'Bapak Ahmad, S.Pd.',
      role: 'BK_TEACHER',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    }
  });

  const admin = await prisma.user.upsert({
    where: { email: 'admin@orbidu.id' },
    update: {},
    create: {
      email: 'admin@orbidu.id',
      passwordHash,
      name: 'Administrator ORBIDU',
      role: 'ADMIN',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
    }
  });

  const studentSoshum = await prisma.user.upsert({
    where: { email: 'budi@orbidu.id' },
    update: {},
    create: {
      email: 'budi@orbidu.id',
      passwordHash,
      name: 'Budi Pratama',
      role: 'STUDENT',
      avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150',
      profile: {
        create: {
          schoolName: 'SMA Negeri 3 Bandung',
          grade: 12,
          majorTrack: 'IPS',
          city: 'Bandung',
          targetPtnId: ugm?.id,
          targetMajorId: manUGM?.id,
          assessment: {
            create: { technology: 65, research: 78, creativity: 85, leadership: 92, communication: 90 }
          }
        }
      }
    }
  });

  const totalUnivs = await prisma.university.count();
  const totalMajors = await prisma.major.count();

  console.log('🎉 100% COMPLETE INGESTION OF ALL 146 OFFICIAL PTNS FINISHED!');
  console.log({
    total_official_institutions: totalUnivs,
    total_majors_in_db: totalMajors,
    demo_accounts: [student.email, studentSoshum.email, bkTeacher.email, admin.email]
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
