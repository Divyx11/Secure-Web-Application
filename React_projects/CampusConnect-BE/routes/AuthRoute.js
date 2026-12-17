import { Router } from "express";
import {
  deleteUser,
  findUser,
  findUsers,
  loginUser,
  registerUser,
  updateUser,
} from "../controller/user.js";

const authRouter = Router();

authRouter.post("/register", registerUser);

authRouter.post("/login", loginUser);

authRouter.delete("/delete", deleteUser);

authRouter.get("/user", findUser);

authRouter.get("/users", findUsers);

authRouter.patch("/updateUser", updateUser);

authRouter.put("/updateUser", updateUser);

export default authRouter;
