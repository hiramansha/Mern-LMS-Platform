import mongoose from "mongoose";
require("dotenv").config();

const dbUrl: string = process.env.DB_URL || "";

const connectDB = async () => {
  if (!dbUrl) {
    console.log("DB_URL not set yet; skipping MongoDB connect");
    return;
  }
  try {
    const data = await mongoose.connect(dbUrl);
    console.log(`Database connected with ${data.connection.host}`);
  } catch (error: any) {
    console.log("Database connection error:", error.message);
    setTimeout(connectDB, 5000);
  }
};

export default connectDB;
