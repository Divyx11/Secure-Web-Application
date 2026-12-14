import { User } from "../models/user.js";

const createUser = async (req, res) => {
  try {
    console.log(req.body);
    const { name, age, address } = req.body;

    const newUser = await User.create({
      name,
      age,
      address,
    });

    res.status(201).json({
      message: "User Created Succefully",
      user: newUser,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
    console.log("");
  }
};

const getUsers = async (req, res) => {
  try {
    const allUsers = await User.find({});
    res.status(200).json({
      users: allUsers,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      error: error.message,
    });
  }
};

export { createUser, getUsers };
