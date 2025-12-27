import type { Request, Response } from "express";
import User from "../models/User.ts";
import UserProfile from "../models/UserProfile.ts";
import generateToken from "../utils/tokenGenerator.ts";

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
    generateToken(res, user.id);
    return res.status(200).json({ user_id: user._id });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

const getUserProfile = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized, no user found" });
    }
    const userProfile = await UserProfile.findOne({
      userId: req.user._id,
    }).populate("userId", "email");
    if (!userProfile) {
      return res.status(404).json({ message: "User profile not found" });
    }
    return res.status(200).json({ profile: userProfile });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
};

const registerUser = async (req: Request, res: Response) => {
  const { email, password, displayName, fullName } = req.body;
  if (!email || !password || !displayName || !fullName) {
    return res.status(400).json({ message: "All fields are required" });
  }
  // Additional registration logic here
  try {
    const userExists = await User.findOne({ email: req.body.email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const savedUser = new User({ email, password });
    await savedUser.save();

    const newProfile = new UserProfile({
      userId: savedUser._id, // Link the profile to the new User's ID
      name: {
        display: displayName,
        full: fullName,
      },
    });
    await newProfile.save();
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: savedUser._id,
        email: savedUser.email,
        displayName: newProfile.name.display,
      },
    });
  } catch (error: any) {
    console.log(error);

    // Specific check for that "Duplicate Key" error on display name
    if (error.code === 11000) {
      return res.status(400).json({ message: "Display name already taken" });
    }

    return res.status(500).json({ message: "Server error" });
  }
};

const updateUserProfile = async (req: Request, res: Response) => {
  const { userId } = req.params;
  const { fullName, email, bio, socials } = req.body;

  try {
    const userProfile = await UserProfile.findOne({ userId });
    if (!userProfile) {
      return res.status(404).json({ message: "User profile not found" });
    }
    if (fullName) userProfile.name.full = fullName;
    if (bio) userProfile.bio = bio;
    if (socials) userProfile.socials = socials;

    if (email) {
      const user = await User.findById(userId);
      if (user) {
        user.email = email;
        await user.save();
      }
    }
    await userProfile.save();

    const updatedProfile = await UserProfile.findOne({ userId }).populate(
      "userId",
      "email"
    );

    return res.status(200).json({ profile: updatedProfile });
  } catch (error: any) {
    console.error(error);
    // Catch duplicate email or display name errors
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "Email or Display Name already taken" });
    }
    return res.status(500).json({ message: "Server error" });
  }
};
export { authenticateUser, getUserProfile, registerUser, updateUserProfile };
