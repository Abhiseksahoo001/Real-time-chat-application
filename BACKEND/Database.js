import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoUrl = process.env.MONGO_URL;

mongoose
  .connect(mongoUrl)
  .then(() => console.log("✅ MongoDB connection complete"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const db = mongoose.connection;

db.on("disconnected", () => {
  console.log("⚠️ MongoDB connection disconnected");
});

export default db;
