import { Router } from "express";
import { registerUser } from "../controller/user.js";

const authRouter = Router();


authRouter.post("/register",registerUser)


export default authRouter