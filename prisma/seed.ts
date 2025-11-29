import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const hashedPassword = await bcrypt.hash('password123', 10);
  const admin = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  const alice = await prisma.user.upsert({
    where: { username: 'alice' },
    update: {},
    create: {
      username: 'alice',
      password: hashedPassword,
      role: 'USER',
    },
  });
  const bob = await prisma.user.upsert({
    where: { username: 'bob' },
    update: {},
    create: {
      username: 'bob',
      password: hashedPassword,
      role: 'USER',
    },
  });

  console.log('Users created:', { admin, alice, bob });

  await prisma.score.createMany({
    data: [
      { playerName: 'alice', score: 1000, userId: alice.id },
      { playerName: 'bob', score: 950, userId: bob.id },
      { playerName: 'alice', score: 900, userId: alice.id },
    ],
    skipDuplicates: true,
  });

  console.log('Sample scores created');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
