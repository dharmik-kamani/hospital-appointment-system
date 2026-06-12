import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Register
export const registerUser = async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
};

// Login
export const loginUser = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.status(400).json({ msg: "User not found" });
  
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ user, token });
};