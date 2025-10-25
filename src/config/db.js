// db.js or config/db.js (recommended to place in a config folder)

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.set("strictQuery", false);

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(
      `✅ MongoDB connected: \x1b[1;36m${conn.connection.host}\x1b[0m`
    );
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
