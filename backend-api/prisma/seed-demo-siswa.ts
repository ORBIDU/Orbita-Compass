/**
 * Akun demo siswa@orbidu.id untuk dicoba teman/dosen di orbidu.com.
 *
 * Hanya menyentuh akun ini: tidak membuat akun admin/guru BK dan tidak mengambil
 * ulang data PTN (beda dengan prisma/seed.ts). Aman dijalankan berkali-kali:
 * - akun belum ada → dibuat beserta profil contohnya;
 * - akun sudah ada → password dikembalikan ke password demo (kalau ada yang
 *   menggantinya) dan langkah aktivasi dilewati, data lain tidak diubah.
 *
 * Jalankan dari folder backend-api dengan DATABASE_URL database tujuan:
 *   npx ts-node prisma/seed-demo-siswa.ts
 */
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { DEMO_SISWA_EMAIL, upsertDemoSiswa } from './demoSiswa';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);
  await upsertDemoSiswa(prisma, passwordHash);

  const user = await prisma.user.findUniqueOrThrow({ where: { email: DEMO_SISWA_EMAIL } });
  // Password lama di User.passwordHash dipindah ke Account saat login (src/config/auth.ts, syncLegacyPassword),
  // jadi mengisinya lagi di sini mengembalikan password demo.
  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash,
      mustChangePassword: false,
      termsAcceptedAt: user.termsAcceptedAt ?? new Date(),
      termsVersion: user.termsVersion ?? '2026-1',
    },
  });
  // Sesi lama dicabut supaya yang sempat mengganti password ikut keluar.
  const { count } = await prisma.session.deleteMany({ where: { userId: user.id } });
  console.log(`Akun demo siap: ${DEMO_SISWA_EMAIL} (sesi lama dicabut: ${count})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
