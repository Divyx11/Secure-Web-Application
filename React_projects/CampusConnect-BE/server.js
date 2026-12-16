import express from "express";
import { logger, myMiddleWare } from "./middleware/myMiddleware.js";
import userRouter from "./routes/AuthRoute.js";
import "dotenv/config";
import connectDB from "./config/db.js";

const app = express();

app.use(express.json());

app.use(logger);

connectDB();

app.use("/user", userRouter);

app.get("/", (req, res) => {
  res.status(200).send("Welcome to the campus Connect!!!!   👋👋👋👋👋👋👋👋");
});

app.post("/createUser", myMiddleWare, (req, res) => {
  const data = req.body;
  console.log(data);
  res.status(201).json({
    success: true,
    message: "User created Succefully",
    data,
  });
});

app.put("/updateUser", (req, res) => {
  res.status(200).json({
    message: "This is the put method api",
    status: true,
  });
});
app.patch("/updateUser", (req, res) => {
  res.status(200).json({
    message: "This is the patch method api",
    status: true,
  });
});

app.delete("/deleteUser", (req, res) => {
  res.status(200).json({
    message: "This is the delete method api",
    status: true,
  });
});

app.listen(4000, () => {
  console.log("App is running on the 4000");
});
