import dotenv from "dotenv";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import User from "../models/auth.js";
dotenv.config();

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    const adminExists = await User.findOne({ role: "admin" });
    if (adminExists) {
      console.log("Admin already exists");
      return process.exit(0);
    }
    const password = await bcrypt.hash("Admin@123", 10);
    await User.create({
      name: "Admin",
      email: "Admin@gmail.com",
      password,
      role: "admin",
    });
    console.log("Admin created successfully");
    process.exit(0);
  } catch (err) {
    console.log("Seeder error:", err.message);
    process.exit(1);
  }
};
start();