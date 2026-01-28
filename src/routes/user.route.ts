import express from "express";
import { createUser, getAllUsers, getUserById, updateUser, deleteUser } from "../controllers/user.controller";

const router = express.Router();

console.log('User routes loaded');

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "User routes working" });
});

router.post("/", createUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;