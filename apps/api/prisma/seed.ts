import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "demo@notifboost.io" },
    update: {},
    create: { email: "demo@notifboost.io", name: "Demo User" },
  });
}
main().finally(() => prisma.$disconnect());
