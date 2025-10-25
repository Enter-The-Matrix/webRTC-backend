import argon2 from "argon2";
import ApiError from "./ApiError.js";

const options = {
  type: argon2.argon2id,
  memoryCost: 2 ** 16, // 64 MB
  timeCost: 3,
  parallelism: 1,
};

// Hash a plain text password
export async function hashPassword(plainTextPassword) {
  try {
    return await argon2.hash(plainTextPassword, options);
  } catch (error) {
    console.error("❌ Password hashing error:", error);
    throw new ApiError(500, "Failed to hash password.");
  }
}

// Verify hashed password against input
export async function verifyPassword(hashedPassword, inputPassword) {
  try {
    return await argon2.verify(hashedPassword, inputPassword);
  } catch (error) {
    console.error("❌ Password verification error:", error);
    throw new ApiError(500, "Failed to verify password.");
  }
}