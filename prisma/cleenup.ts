import { prisma } from "@/lib/prisma";


async function main() {
  console.log('🧹 Sweeping up dummy data...');

  // Delete any user whose ID starts with "seed-"
  const deletedUsers = await prisma.user.deleteMany({
    where: {
      id: {
        startsWith: 'seed-',
      },
    },
  });

  console.log(`✅ Successfully deleted ${deletedUsers.count} dummy users and their cascading posts!`);
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());