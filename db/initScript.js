import prisma from "./prisma.js";
import bcrypt from "bcryptjs";

async function main() {
  await prisma.message.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();
  const passwordHash = await bcrypt.hash("123", 10);
  const user = await prisma.user.create({
    data: {
      username: "user",
      passwordHash,
      email: "user@user.com",
    },
  });
  console.log("Database reset.");
}

main();
