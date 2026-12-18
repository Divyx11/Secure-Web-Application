import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String },
    description: { type: String, default: "" },
    date: { type: Date, required: true },
    venue: { type: String, default: "" },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
  },
  { timestamp: true },
);

export const eventModel = mongoose.model("events", eventSchema);
