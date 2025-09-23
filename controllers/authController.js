import * as authQueries from "../db/authQueries.js";

export async function authRegisterPost(req, res) {
  const { username, email, password } = req.body;
  const user = await authQueries.createUser(username, email, password);
  res.json(user);
}

export function authLoginPost() {}
