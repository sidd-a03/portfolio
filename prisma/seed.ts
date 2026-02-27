import { CARD_COLORS } from "@/constants";
import { prisma } from "@/lib/prisma";


// 1. Array of 20 realistic visitors and their messages
export const seedVisitors = [
  { name: "Alex Chen", email: "alex.c@example.com", message: "The Framer Motion animations on those cards are incredibly smooth. Great job!", color: CARD_COLORS[0] }, // #182449
  { name: "Sarah Jenkins", email: "sarahj@devmail.com", message: "Really clean Next.js architecture. Love the interactive grid pattern.", color: CARD_COLORS[1] }, // #1B1F3B
  { name: "Marcus", email: "marcus.web3@example.com", message: "Nice portfolio! Are you planning to showcase any of your Web3 projects here soon?", color: CARD_COLORS[2] }, // #1C2541
  { name: "Priya", email: "priya.dev@example.com", message: "The dark mode implementation is flawless. The glowing borders pop perfectly.", color: CARD_COLORS[3] }, // #16213E
  { name: "DevOps Dan", email: "dan.ops@example.com", message: "Great use of Neon and Prisma. The serverless database architecture is the way to go.", color: CARD_COLORS[4] }, // #241734
  { name: "Elena", email: "elena.ui@example.com", message: "Visually stunning. The spotlight hover effect is a really nice touch!", color: CARD_COLORS[5] }, // #2A1E3F
  { name: "James T.", email: "jamest@example.com", message: "Inspiring work! I'm learning the MERN stack right now, and this gives me UI goals.", color: CARD_COLORS[6] }, // #261C2C
  { name: "Nina", email: "nina.code@example.com", message: "Love the 'git commit -m visited' header. Very clever!", color: CARD_COLORS[7] }, // #2C1A47
  { name: "David K.", email: "davidk@example.com", message: "Stopping by to drop a star! Is the code for this CLI tool open source?", color: CARD_COLORS[8] }, // #0F2E2E
  { name: "Zack", email: "zack.wsl@example.com", message: "The performance is lightning fast. Vercel + Neon is unmatched.", color: CARD_COLORS[9] }, // #0E2A24
  { name: "Rachel", email: "rachel.design@example.com", message: "The typography choices are excellent. Very readable and modern.", color: CARD_COLORS[10] }, // #12372A
  { name: "Samir", email: "samir.dev@example.com", message: "Just testing out the guestbook form... it works perfectly! Zod validation is a lifesaver.", color: CARD_COLORS[11] }, // #102820
  { name: "Chloe", email: "chloe.m@example.com", message: "Beautiful use of Tailwind CSS. Did you use Aceternity UI for these components?", color: CARD_COLORS[12] }, // #2A1A1A
  { name: "Jordan", email: "jordan.tech@example.com", message: "Clean code, clean UI. You nailed it.", color: CARD_COLORS[13] }, // #2C1624
  { name: "Mia", email: "mia.frontend@example.com", message: "The avatar fallback logic is super clean. Details matter!", color: CARD_COLORS[14] }, // #301B2D
  { name: "Omar", email: "omar.sys@example.com", message: "Solid backend setup with Better Auth. Much easier than configuring NextAuth from scratch.", color: CARD_COLORS[15] }, // #2B1F17
  
  // Loops back to the start of the colors
  { name: "Lily", email: "lily.dev@example.com", message: "This makes me want to rebuild my entire portfolio from scratch...", color: CARD_COLORS[0] }, // #182449
  { name: "Wei", email: "wei.fullstack@example.com", message: "Awesome to see another developer using Zsh and WSL. The dev environment shapes the code!", color: CARD_COLORS[1] }, // #1B1F3B
  { name: "Emma", email: "emma.j@example.com", message: "I could play with those tilting hover cards all day.", color: CARD_COLORS[2] }, // #1C2541
  { name: "Lucas", email: "lucas.backend@example.com", message: "Left a trace! Keep up the great work.", color: CARD_COLORS[3] }  // #16213E
];

async function main() {
  console.log('🌱 Starting database seed...');

  // 2. Create the Admin user (You!)
  await prisma.user.upsert({
    where: { email: 'admin@portfolio.local' },
    update: {},
    create: {
      id: 'seed-admin-sidd-a03',
      name: 'sidd-a03',
      email: 'admin@portfolio.local',
      role: 'ADMIN',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sidd-a03', 
      posts: {
        create: [
          { content: 'Welcome to my guestbook! Feel free to leave a trace.',
            color: '#1B1F3B'
          }
        ]
      }
    }
  });

  console.log('✅ Admin user created.');

  // 3. Loop through the array and create the 20 visitors
  for (const visitor of seedVisitors) {
    // We use a simple regex to remove spaces for the DiceBear avatar URL
    const seedName = visitor.name.replace(/\s/g, ''); 
    
    await prisma.user.upsert({
      where: { email: visitor.email },
      update: {}, // Do nothing if they already exist
      create: {
        id: `seed-${seedName.toLowerCase()}`,
        name: visitor.name,
        email: visitor.email,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${seedName}`,
        posts: {
          create: [
            { content: visitor.message,
              color: visitor.color
            }
          ]
        }
      }
    });
  }

  console.log(`✅ Successfully seeded ${seedVisitors.length} visitors and their messages.`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:');
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });