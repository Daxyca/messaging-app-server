import { Router } from "express";
import * as authController from "../controllers/authController.js";

export const authRouter = Router();

authRouter.post("/register", authController.authRegisterPost);
authRouter.post("/login", authController.authLoginPost);
