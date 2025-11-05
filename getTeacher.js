import { PrismaClient } from './generated/prisma/index.js';
const prisma = new PrismaClient();

async function main() {
  const teachers = await prisma.teacher.findMany();
  console.log(teachers);
}

main()
  .catch(console.error)
  .finally(async () => await prisma.$disconnect());
