import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import feedbackRoutes from "./routes/feedbackRoutes.js";

dotenv.config();

// Fix for __dirname and __filename in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas Connection
mongoose.connect("mongodb+srv://kalbandenirmal4_db_user:NK_MongoDB21@cluster0.qmvkfao.mongodb.net/feedbackDB?appName=Cluster0")
  .then(() => console.log("✅ MongoDB Connected (Atlas)"))
  .catch(err => console.error("❌ DB Connection Error:", err));

// Default Route
app.get("/", (req, res) => {
  res.send("API is running successfully ✅");
});

// Feedback Routes
app.use("/api/feedback", feedbackRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
