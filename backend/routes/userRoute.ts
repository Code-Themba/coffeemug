import express from "express";
import {
  authenticateUser,
  getUserProfile,
  registerUser,
  updateUserProfile,
} from "../controllers/userController.ts";
import { protect } from "../middleware/authMiddleware.ts";

const router = express.Router({ mergeParams: true });

router.get("/profile/:userId", protect, getUserProfile);
router.post("/register", registerUser);
router.post("/login", authenticateUser);
router.put("/profile/:userId", protect, updateUserProfile);

export default router;
