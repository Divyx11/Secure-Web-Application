import express from "express";
import { logger } from "./middleware/myMiddleware.js";
import authRouter from "./routes/AuthRoute.js";
import "dotenv/config";
import connectDB from "./config/db.js";

const app = express();

app.use(express.json());

connectDB();

app.use("/auth", logger, authRouter);

app.listen(4000, () => {
  console.log("App is running on the 4000");
});
