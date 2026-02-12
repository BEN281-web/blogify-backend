import express from "express";
import { deletePost } from "../controllers/post.controller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.delete("/:id", protect, deletePost);

export default router;
