import { Router } from "express";
import * as messagesController from "../controllers/messagesController.js";

export const messagesRouter = Router();

messagesRouter.get("/", messagesController.messagesGet);
messagesRouter.get("/:userId", messagesController.messagesByUserGet);
messagesRouter.post("/:userId", messagesController.messagesByUserPost);
