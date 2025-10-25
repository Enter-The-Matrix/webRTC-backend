import jwt from "jsonwebtoken";
import ApiError from "./ApiError.js";

export function generateToken(payload) {
  try {
    if (!process.env.JWT_SECRET) {
      throw new ApiError(500, "JWT_SECRET is not defined in environment variables.");
    }

    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || "7d",
    });
  } catch (error) {
    console.error("❌ JWT generation error:", error);
    throw new ApiError(500, "Failed to generate authentication token.");
  }
}