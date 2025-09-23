import prisma from "./prisma.js";

export async function getCurrentUserMessages(id) {
  return await prisma.message.findMany({
    where: {
      OR: [{ senderId: id }, { receiverId: id }],
    },
  });
}
