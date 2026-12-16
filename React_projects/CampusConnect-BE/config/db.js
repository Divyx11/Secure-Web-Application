import mongoose from "mongoose";

const connectDB = async (req, res) => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/CampusConnect",
    );
    console.log("Database Connected Succefully")
  } catch (err) {
    console.log("error happended in mongo", err.message);
    res
      .status(500)
      .json({ staus: "false", message: "Something is happeneded in mongo DB" });
  }
};

export default connectDB;
