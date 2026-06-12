import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";
import User from "./model/User.js";
import apiRouter from "./routes/api.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Seeding Admin Account
const seedAdmin = async () => {
  try {
    const adminEmail = "admin@gmail.com";
    const adminExists = await User.findOne({ email: adminEmail });

    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await User.create({
        name: "Admin User",
        email: adminEmail,
        password: hashedPassword,
        role: "admin",
        contactNo: "9999999999",
      });
      console.log("=================================================");
      console.log("👤 ADMIN USER SEEDED SUCCESSFULY");
      console.log("Email: admin@gmail.com");
      console.log("Password: admin123");
      console.log("=================================================");
    } else {
      console.log("👤 Admin user already exists in database.");
    }
  } catch (err) {
    console.error("❌ Failed to seed Admin user:", err.message);
  }
};

// ================= MONGODB CONNECT =================
mongoose
  .connect(process.env.MONGO_URL)
  .then(async () => {
    console.log("💾 MongoDB Connected");
    await seedAdmin();
  })
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ================= ROUTES =================
app.use((req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: "Database connection is not active. Please ensure your IP address is whitelisted in your MongoDB Atlas cluster dashboard."
    });
  }
  next();
});

app.use("/api", apiRouter);

// Basic health check route
app.get("/", (req, res) => {
  res.json({ message: "Hospital Appointment Management API is active" });
});

// ================= SERVER START =================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server Running on Port ${PORT}`);
});