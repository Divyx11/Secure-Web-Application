import { Router } from "express";
import {
  deleteUser,
  findUser,
  findUsers,
  loginUser,
  registerUser,
  updateUser,
} from "../controller/user.js";
import { verifyToken } from "../middleware/verifyToken.js";

const authRouter = Router();

authRouter.post("/register", registerUser);

authRouter.post("/login", loginUser);

authRouter.delete("/delete", verifyToken, deleteUser);

authRouter.get("/user", verifyToken, findUser);

authRouter.get("/users", verifyToken, findUsers);

authRouter.patch("/updateUser", verifyToken, updateUser);

authRouter.put("/updateUser", verifyToken, updateUser);

export default authRouter;
