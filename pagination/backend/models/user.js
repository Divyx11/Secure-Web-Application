import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  name: { type: String, required: true, minimum: 3 },
  age: { type: Number, maximum: 120 },
  address: {
    street: { type: String, required: true },
    city: { type: String },
    state: { type: String },
    pincode: { type: Number },
  },
});

export const User = mongoose.model("users", userSchema);
