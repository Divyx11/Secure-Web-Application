import mongoose from "mongoose";

const postSchema = mongoose.Schema({
  text: { type: String, required: true, trim: true, maxLength: 500 },
  image: { type: String, default: "" },
  imageData: { type: String, select: false },
  imageType: { type: String, select: false },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "users" }],
});

export const postModel = mongoose.Schema("posts", postSchema);
