import { User } from "../models/user.js";

export const registerUser = async (req, res) => {
  try {
    const user = req.body;
    const { name, role, email, password, username } = req.body;

    if (!user) {
      res.status(400).json({
        message: "Missing Details!!!",
        status: false,
      });
    }

    if (!name || !role || !email || !password || !username) {
      res.status(400).json({
        message: "Missing Details!!!",
        status: false,
      });
    }

    const alreadyUser = await User.findOne({ email });

    if (alreadyUser) {
      return res.status(200).json({
        message: `user already exist with ${email}`,
        status: true,
      });
    }

    const newUser = await User.create({
      name,
      role,
      email,
      password,
      username,
    });

    return res.status(201).json({
      message: "User Created Succefully",
      status: true,
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Failed: " + error.message,
      status: false,
    });
  }
};


