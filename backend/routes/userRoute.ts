import express from "express";
import {
  authenticateUser,
  getUserProfile,
  registerUser,
} from "../controllers/userController.ts";

const router = express.Router({ mergeParams: true });

router.get("/profile/:userId", getUserProfile);

// 2. Updated POST route
router.post("/register", registerUser);
router.post("/login", authenticateUser);

export default router;
