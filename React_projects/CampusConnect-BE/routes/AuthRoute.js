import { Router } from "express";
import { registerUser } from "../controller/register.js";

const userRouter = Router();

userRouter.post("/register", registerUser);

export default userRouter;
