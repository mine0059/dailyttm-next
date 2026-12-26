import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const users = [
  { email: "alice@example.com", name: "Alice Johnson" },
  { email: "bob@example.com", name: "Bob Smith" },
  { email: "carol@example.com", name: "Carol Williams" },
  { email: "dave@example.com", name: "Dave Brown" },
  { email: "eve@example.com", name: "Eve Davis" },
  { email: "frank@example.com", name: "Frank Miller" },
  { email: "grace@example.com", name: "Grace Wilson" },
  { email: "henry@example.com", name: "Henry Moore" },
  { email: "irene@example.com", name: "Irene Taylor" },
  { email: "jack@example.com", name: "Jack Anderson" },
];

async function main() {
  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
      },
      create: user,
    });
  }

  console.log(`Seeded ${users.length} users successfully`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
