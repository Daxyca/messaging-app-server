import prisma from "./prisma.js";
import bcrypt from "bcryptjs";

async function main() {
  await prisma.session.deleteMany();
  await prisma.message.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();
  const passwordHash = await bcrypt.hash("123", 10);
  const users = await prisma.user.createManyAndReturn({
    data: [
      {
        username: "user",
        passwordHash,
        email: "user@user.com",
      },
      {
        username: "david",
        passwordHash,
        email: "david@david.com",
      },
      {
        username: "john",
        passwordHash,
        email: "john@john.com",
      },
    ],
  });
  console.log(users);
  const messages = await prisma.message.createManyAndReturn({
    data: [
      {
        content: "Hi david!",
        senderId: users[0].id,
        receiverId: users[1].id,
      },
      {
        content: "Hewo user!",
        senderId: users[1].id,
        receiverId: users[0].id,
      },
      {
        content: "Hi john!",
        senderId: users[0].id,
        receiverId: users[2].id,
      },
      {
        content: "Hey there user!",
        senderId: users[2].id,
        receiverId: users[0].id,
      },
    ],
  });
  console.log(messages);
  const profile = await prisma.profile.create({
    data: {
      userId: users[0].id,
      displayName: "The User",
      firstName: "User",
      lastName: "Name",
      birthDate: new Date(),
      bio: "I'm a user.",
      sexAtBirth: "M",
      location: "US",
    },
  });
  console.log(profile);
  console.log("Database reset.");
}

main();
