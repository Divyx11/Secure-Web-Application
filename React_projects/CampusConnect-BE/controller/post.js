import { postModel } from "../models/posts.js";

export const createPost = async (req, res) => {
  try {
    const { des } = req.body;
    console.log("req.user data", req.user);
    const userId = req.user.id;
    if (!des) {
      return res.status(400).json({
        message: "Token not Found",
        status: false,
      });
    }
    if (!userId) {
      return res.status(400).json({
        message: "User is required, userId is  null",
        status: false,
      });
    }
    const imageData = req.file ? req.file.buffer : null;
    const imageType = req.file ? req.file.minetype : null;

    const postdata = await postModel.create({
      des,
      imageData,
      imageType,
      author: userId,
    });
    return res.status(200).json({
      message: "Post is created",
      status: true,
      data: postdata,
    });

    
  } catch (error) {
    console.log("Error creating post: " + error.message);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
