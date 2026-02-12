import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.routes.js";

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());
app.use(cookieParser());

/* Routes */
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

/* Health Check */
app.get("/health", (req, res) => {
  res.status(200).json({ message: "Server running" });
});

export default app;
