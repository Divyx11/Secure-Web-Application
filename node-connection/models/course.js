import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  courseId: { type: String, unique: true },
  modules: { type: Array, default: [] },
});

export const Course = mongoose.model("course", courseSchema);
