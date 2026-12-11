import mongoose, { Types } from "mongoose";
import { User } from "./models/user.js";
import { Course } from "./models/course.js";

const modulesDetails = [
  {
    name: "C Programming",
    faculty: "Mahesh",
  },
  {
    name: "DSA",
    faculty: "Sharon",
  },
  {
    name: "C++ Programming",
    faculty: "Abhilasha",
  },
  {
    name: "LSP",
    faculty: "Manikanta",
  },
  {
    name: "AI/ML",
    faculty: "Someshwar",
  },
  {
    name: "SWA",
    faculty: "Abhishek",
  },
  {
    name: "SSE",
    faculty: "Unknown",
  },
];

const connectDb = async () => {
  try {
    await mongoose.connect(
      process.env.mongodbURI || "mongodb://localhost:27017/ASSD",
    );
    console.log("Mongodb COnnected Succefully");

    const courseDetail = await Course.findOne({ courseName: "ASSD" });

    if (!courseDetail) {
      await Course.create({
        courseName: "ASSD",
        courseId: "CDAC-ASSD",
        modules: modulesDetails,
      });
    }

    // console.log("Course created");

    console.log("Course Details ", courseDetail);

    for (let i = 0; i < 100; i++) {
      await User.create({
        name: `Deep-${i}`,
        course: courseDetail._id,
        age: 10 + i,
        gender: i % 2 == 0 ? "Male" : "Female",
      });
    }

    console.log("user created succefully ");
  } catch (error) {
    console.log("Unable to connect with the database");
  } finally {
    await mongoose.disconnect();
  }
};

connectDb();

// export default connectDb;
