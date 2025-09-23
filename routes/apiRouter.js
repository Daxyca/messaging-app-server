import { Router } from "express";
import { authRouter } from "./authRouter.js";
import { messagesRouter } from "./messagesRouter.js";
import { profileRouter } from "./profileRouter.js";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/messages", messagesRouter);
apiRouter.use("/profile", profileRouter);
