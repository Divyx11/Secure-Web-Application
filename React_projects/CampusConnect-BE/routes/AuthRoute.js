import { Router } from "express";
import { registerUser } from "../controller/register.js";
import { logger } from "../middleware/myMiddleware.js";

const authRouter = Router();

authRouter.post("/register", logger, registerUser);

export default authRouter;
