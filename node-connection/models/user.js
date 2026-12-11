import mongoose from "mongoose";
import { Course } from "./course.js";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: [3, "Name must be at least 3 characters"],
    maxlength: [50, "Name cannot exceed 50 characters"],
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: Course,
    required: true,
  },
  age: { type: Number, maximum: 120 },
  gender: { type: String, enum: ["Male", "Female", "others"] },
});

export const User = mongoose.model("user", userSchema);
