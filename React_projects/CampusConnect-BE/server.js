import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import { logger } from "./middleware/logger.js";
import authRouter from "./routes/AuthRoute.js";
import { verifyToken } from "./middleware/verifyToken.js";
import userRouter from "./routes/userRoute.js";

const app = express();

app.use(express.json());

connectDB();

app.use("/auth", logger, authRouter);
app.use("/user", verifyToken, userRouter);

app.listen(4000, () => {
  console.log("App is running on the 4000");
});
