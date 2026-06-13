import { PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const pw = await hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@sma1.edu' },
    update: {},
    create: { email: 'admin@sma1.edu', password: pw, role: Role.ADMIN },
  });
  console.log('Seed selesai');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
