import express from "express";
import authRouter from "./router/authRouter.js";
import "dotenv/config";
import { connectDB } from "./config/db.js";

const app = express();

app.use(express.json());

connectDB();

app.use("/auth", authRouter);

app.listen(4000, () => {
  console.log("Server Running on 4000 port");
});
