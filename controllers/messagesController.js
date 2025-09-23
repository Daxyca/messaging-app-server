import * as messagesQueries from "../db/messagesQueries.js";

export async function messagesGet(req, res) {
  const currentUser = req.user;
  const messages = await messagesQueries.getUserMessages(currentUser.id);
  res.json({ get: true, messages });
}

export async function messagesByUserGet(req, res) {
  const currentUser = req.user;
  const otherUserId = req.params.userId;
  const messages = await messagesQueries.getUserMessagesByUser(
    currentUser.id,
    otherUserId
  );
  res.json({ get: true, messages });
}

export async function messagesByUserPost(req, res) {
  const senderId = req.user.id;
  const receiverId = req.params.userId;
  const content = req.body.content;
  const message = await messagesQueries.createMessage({
    senderId,
    receiverId,
    content,
  });
  if (message) {
    res.json({ sent: true, message: "Message sent." });
  } else {
    res.json({ sent: false, message: "Message not sent." });
  }
}
