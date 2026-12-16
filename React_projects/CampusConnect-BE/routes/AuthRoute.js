import { Router } from "express";
import { registerUser } from "../controller/register.js";
import { logger } from "../middleware/myMiddleware.js";

const userRouter = Router();

userRouter.post("/register", logger, registerUser);

export default userRouter;
