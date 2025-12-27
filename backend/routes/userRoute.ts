import express from "express";
import {
  authenticateUser,
  registerUser,
} from "../controllers/userController.ts";

const router = express.Router();

router.get("/me", (req, res) => {
  console.log("Me route accessed");
  res.status(200).json({ message: "Hello from the Me route!" });
});

// 2. Updated POST route
router.post("/register", registerUser);
router.post("/login", authenticateUser);

export default router;
