import type { Request, Response } from "express";
import User from "../models/User.ts";

const authenticateUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    return res.status(200).json({ user_id: user._id });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

const getUserProfile = async (req: Request, res: Response) => {};

const registerUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  // Additional registration logic here
  try {
    const userExists = await User.findOne({ email: req.body.email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({ email, password });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
};

const updateUserProfile = async (req: Request, res: Response) => {};
export { authenticateUser, registerUser };
