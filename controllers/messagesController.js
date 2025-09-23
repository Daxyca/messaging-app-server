import * as messagesQueries from "../db/messagesQueries.js";

export async function messagesGet(req, res) {
  const currentUser = req.user;
  const messages = await messagesQueries.getCurrentUserMessages(currentUser.id);
  res.json({ get: true, messages });
}

export function messagesPost() {}
