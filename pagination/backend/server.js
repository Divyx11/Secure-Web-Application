import mongoose from "mongoose";
import { connectDB } from "./db/db/js";
import express from express;
import { createUser, getUsers } from "./controller/user";



const app = express()

connectDB()

app.post("/createuser",createUser);
app.get("/users",getUsers);

app.listen(process.env.PORT || 4000 ,()=>{
    console.log("server running on 4000 Port");
})
