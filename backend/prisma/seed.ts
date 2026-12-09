import 'dotenv/config';
import { PrismaClient, UserRole } from '@prisma/client';
import argon2 from 'argon2';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const email = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SUPER_ADMIN_PASSWORD;
  const name = process.env.SUPER_ADMIN_NAME ?? 'Super Admin';

  if (!email || !password || password.length < 12) {
    throw new Error('Set SUPER_ADMIN_EMAIL and SUPER_ADMIN_PASSWORD (minimum 12 characters) before seeding.');
  }

  const passwordHash = await argon2.hash(password);
  await prisma.user.upsert({
    where: { email },
    update: { name, passwordHash, role: UserRole.SUPER_ADMIN, isActive: true },
    create: { name, email, passwordHash, role: UserRole.SUPER_ADMIN }
  });
  console.log('Super Admin account is ready.');
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
}).finally(async () => prisma.$disconnect());