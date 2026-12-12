import mongoose from "mongoose";

export default connectDB = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/pagination",
    );
    console.log("Database connected succefully");
  } catch (error) {
    console.log("Unable to conect to the DB : " + error);
  } finally {
    await mongoose.disconnect();
  }
};
