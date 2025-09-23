import prisma from "./prisma.js";

export async function createUser(username, passwordHash, email) {
  return await prisma.user.create({
    data: {
      username,
      passwordHash,
      email,
    },
  });
}

export async function getUserForLocalStrategy(username) {
  return await prisma.user.findUnique({
    where: {
      username,
    },
    include: {
      passwordHash: true,
    },
  });
}
