import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authrouter from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import uploadRoutes from './routes/upload.js';
import hotelDetailRoutes from "./routes/hotelDetail.js";
import wishlistRoutes from "./routes/Wishlist.js";

dotenv.config();

const app = express();

/* ---------------- MIDDLEWARE ---------------- */
app.use(express.json());

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

/* ---------------- DATABASE ---------------- */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

/* ---------------- ROUTES ---------------- */
app.use("/", authrouter);     
app.use("/admin", adminRoutes);
app.use('/', uploadRoutes);
app.use("/hotel", hotelDetailRoutes);
app.use("/",wishlistRoutes);



/* ---------------- TEST ROUTE ---------------- */
app.get("/", (req, res) => {
  res.send("API is working");
});

/* ---------------- SERVER ---------------- */
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
