import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import { logger } from "./middleware/logger.js";
import authRouter from "./routes/AuthRoute.js";
import { verifyToken } from "./middleware/verifyToken.js";
import userRouter from "./routes/userRoute.js";
import { requireAdmin } from "./middleware/verifyRols.js";
import postRouter from "./routes/postRoute.js";
import cors from "cors";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));

app.use(express.json());

connectDB();

app.use("/auth", logger, authRouter);
app.use("/user", verifyToken, requireAdmin, userRouter);

app.use("/post", verifyToken, postRouter);

app.listen(4000, () => {
  console.log("App is running on the 4000");
});
