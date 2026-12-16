import mongoose from "mongoose";

const connectdb = async (req, res) => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database Connected Successfully!!!");
  } catch (error) {
    console.log("Error Message: " + error.message);
    res.status(500).json({
      message: "Failed to connect Mongo DB",
      status: false,
    });
  }
};

export default connectdb;
