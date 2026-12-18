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

const userRouter = Router();

userRouter.delete("/delete", deleteUser);

userRouter.get("/user", findUser);

userRouter.get("/users", findUsers);

userRouter.patch("/updateUser", updateUser);

userRouter.put("/updateUser", updateUser);

export default userRouter;
