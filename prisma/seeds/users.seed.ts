import * as bcrypt from 'bcrypt';
import { PrismaClient, Role } from '../../src/generated/prisma/client';

function requireEnv(name: string): string {
  const value = process.env[name];

  if (value === undefined || value.trim() === '') {
    throw new Error(`Missing required environment variable ${name}`);
  }

  return value;
}

export async function seedUsers(prisma: PrismaClient) {
  const email = requireEnv('DEFAULT_SUPERADMIN_EMAIL').trim();
  const firstName = requireEnv('DEFAULT_SUPERADMIN_FIRST_NAME').trim();
  const lastName = requireEnv('DEFAULT_SUPERADMIN_LAST_NAME').trim();
  const middleName = requireEnv('DEFAULT_SUPERADMIN_MIDDLE_NAME').trim();
  const password = requireEnv('DEFAULT_SUPERADMIN_PASSWORD');

  await prisma.users.upsert({
    where: { email },
    create: {
      email,
      firstName,
      lastName,
      middleName,
      password: await bcrypt.hash(password, 10),
      role: Role.SUPERADMIN,
    },
    update: {},
  });

  console.log('  ✔ Users seeded');
}
