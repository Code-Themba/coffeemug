import express from "express";
import {
  authenticateUser,
  getUserProfile,
  registerUser,
  updateUserProfile,
} from "../controllers/userController.ts";

const router = express.Router({ mergeParams: true });

router.get("/profile/:userId", getUserProfile);
router.post("/register", registerUser);
router.post("/login", authenticateUser);
router.put("/profile/:userId", updateUserProfile);

export default router;
