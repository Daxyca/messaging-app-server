import prisma from "./prisma.js";

export async function getUserMessages(userId) {
  return await prisma.message.findMany({
    where: {
      OR: [{ senderId: userId }, { receiverId: userId }],
    },
    select: {
      id: true,
      createdAt: true,
      sender: {
        select: {
          id: true,
          username: true,
        },
      },
      receiver: {
        select: {
          id: true,
          username: true,
        },
      },
      content: true,
    },
  });
}

export async function getUserMessagesByUser(currentUserId, otherUserId) {
  return await prisma.message.findMany({
    where: {
      OR: [
        { AND: [{ senderId: currentUserId }, { receiverId: otherUserId }] },
        { AND: [{ senderId: otherUserId }, { receiverId: currentUserId }] },
      ],
    },
    select: {
      id: true,
      createdAt: true,
      sender: {
        select: {
          id: true,
          username: true,
        },
      },
      receiver: {
        select: {
          id: true,
          username: true,
        },
      },
      content: true,
    },
  });
}

export async function createMessage({ senderId, receiverId, content }) {
  return await prisma.message.create({
    data: {
      content,
      senderId,
      receiverId,
    },
  });
}
