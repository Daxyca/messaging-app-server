import * as authQueries from "../db/authQueries.js";
import passport from "passport";
import bcrypt from "bcryptjs";

export async function authRegisterPost(req, res) {
  const { username, email, password } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await authQueries.createUser(username, passwordHash, email);
  res.json(user);
}

export function authLoginPost(req, res, next) {
  passport.authenticate("local", (err, user, info, status) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({ login: false, message: info.message });
    }
    req.login(user, (err) => {
      if (err) return next(err);
      res.json({ login: true, message: "Logged in successfully!", user });
    });
  })(req, res, next);
}
