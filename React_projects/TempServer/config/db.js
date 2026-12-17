import mongoose from "mongoose";

export const connectDB = async (req, res) => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database connected Succefully");
  } catch (error) {
    res.status(500).json({
      message: "Database Failure",
      status: false,
    });
    process.exit(1);
  }
};
