import JwtToken from "react-auth-kit/token/JwtToken";
import { User } from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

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

    if (typeof email !== "string") {
      return res.status(400).json({
        message: "Invalid email format",
        status: false,
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password is too short",
        status: false,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const alreadyUser = await User.findOne({ email });
    if (alreadyUser) {
      return res.status(200).json({
        message: `User with ${email} already exists!!!`,
      });
    }

    const createdUser = await User.create({
      name,
      email,
      password: hashedPassword,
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

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({
        message: "Missing Email",
        status: false,
      });
    }

    if (typeof email !== "string") {
      return res.status(400).json({
        message: "Invalid email format",
        status: false,
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password is too short",
        status: false,
      });
    }

    const user = await User.findOne({ email });

    const isCorrectPass = bcrypt.compare(password, user.password);

    const payload = {
      id: user._id,
      name: user.name,
      role: user.role,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
      expiresIn: "15m",
    });

    if (user && isCorrectPass) {
      return res.status(200).json({
        message: "User found Successfully",
        status: true,
        token: token,
      });
    } else {
      return res.status(401).json({
        message: "User not found",
        status: false,
      });
    }
  } catch (error) {
    console.log("login Error: " + error.message);
    res.status(500).json({
      message: "Internal Server Error ",
      success: false,
    });
  }
};

export const deleteUser = async (req, res) => {
  const { email } = req.body;

  try {
    if (!email) {
      return res.status(400).json({
        message: "Invalid Email",
        status: false,
      });
    }
    if (typeof email !== "string") {
      return res.status(400).json({
        message: "Invalid Email",
        status: false,
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "User not found",
        status: false,
      });
    }

    const { deletedCount } = await User.deleteOne({ email });

    if (!deletedCount) {
      return res.status(500).json({
        message: "User not Deleted",
        status: false,
      });
    }

    return res.status(200).json({
      message: "user deleted Succefully",
      status: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      status: false,
    });
  }
};

export const findUser = async (req, res) => {
  const { email } = req.query;

  try {
    if (!email) {
      return res.status(400).json({
        message: "Invalid Email",
        status: false,
      });
    }
    if (typeof email !== "string") {
      return res.status(400).json({
        message: "Invalid Email",
        status: false,
      });
    }
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "User not found",
        status: false,
      });
    }

    return res.status(200).json({
      message: "User found",
      status: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      status: false,
    });
  }
};

export const findUsers = async (req, res) => {
  try {
    const users = await User.find();

    return res.status(200).json({
      message: "Users",
      status: true,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
      status: false,
    });
  }
};

export const updateUser = async (req, res) => {
  const { name, email, role, username } = req.body;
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

    if (typeof email !== "string") {
      return res.status(400).json({
        message: "Invalid email format",
        status: false,
      });
    }

    const alreadyUser = await User.findOne({ email });
    if (!alreadyUser) {
      return res.status(200).json({
        message: `User Not Found`,
        status: false,
      });
    }

    const user = await User.findOneAndUpdate(
      { email },
      { name, email, username, role },
      { new: true, runValidators: true },
    );

    return res.status(200).json({
      message: "User is updated",
      status: true,
      data: user,
    });
  } catch (error) {
    console.log("update Error: " + error.message);
    res.status(400).json({
      message: "Invalid Details",
      success: false,
    });
  }
};


