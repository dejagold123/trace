import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create a test user
  const user = await prisma.user.create({
    data: {
      email: 'test@trace.app',
      username: 'testuser',
      password: 'hashed_password_here', // In real app, this would be hashed
    },
  });

  console.log('Created test user:', user);

  // Create a test project
  const project = await prisma.project.create({
    data: {
      userId: user.id,
      name: 'AI Research',
      description: 'Research about AI agents and LLMs',
    },
  });

  console.log('Created test project:', project);

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
