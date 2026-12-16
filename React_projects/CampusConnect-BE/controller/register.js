import { User } from "../models/user.js";

export const registerUser = async (req, res) => {
  const { name, username, password, email, role } = req.body;
  const userData = {
    name,
    username,
    password,
    email,
    role,
  };

  try {
    if (!name) {
      return res.status(400).json({
        message: "Name is Missing",
        success: false,
      });
    } else if (!username) {
      return res.status(400).json({
        message: "username is missing",
        success: false,
      });
    } else if (!password) {
      return res.status(400).json({
        message: "Password is missing",
        success: false,
      });
    } else if (!role) {
      return res.status(400).json({
        message: "role is missing",
        success: false,
      });
    } else if (!email) {
      return res.status(400).json({
        message: "email is missing",
        success: false,
      });
    }

    const alreadyUser = await User.findOne({ email });
    if (alreadyUser) {
      return res.status(200).json({
        message: `User with ${email} already exists!!!`,
      });
    }

    const createdUser =await User.create({
      name,
      email,
      password,
      username,
      role,
    });

    return res.status(201).json({
      message: "registered Successfully",
      data: createdUser,
    });
  } catch (error) {
    console.log("Register Error: " + error.message);
    res.status(400).json({
      message: "Invalid Details",
      success: false,
    });
  }
};
