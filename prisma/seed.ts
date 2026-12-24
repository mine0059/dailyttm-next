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
  { email: "alice@example.com", username: "alice", name: "Alice Johnson", phone: "+2348011111111" },
  { email: "bob@example.com", username: "bob", name: "Bob Smith", phone: "+2348022222222" },
  { email: "carol@example.com", username: "carol", name: "Carol Williams", phone: "+2348033333333" },
  { email: "dave@example.com", username: "dave", name: "Dave Brown", phone: "+2348044444444" },
  { email: "eve@example.com", username: "eve", name: "Eve Davis", phone: "+2348055555555" },
  { email: "frank@example.com", username: "frank", name: "Frank Miller", phone: "+2348066666666" },
  { email: "grace@example.com", username: "grace", name: "Grace Wilson", phone: "+2348077777777" },
  { email: "henry@example.com", username: "henry", name: "Henry Moore", phone: "+2348088888888" },
  { email: "irene@example.com", username: "irene", name: "Irene Taylor", phone: "+2348099999999" },
  { email: "jack@example.com", username: "jack", name: "Jack Anderson", phone: "+2348010101010" },
];

async function main() {
  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        username: user.username,
        name: user.name,
        phone: user.phone,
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
