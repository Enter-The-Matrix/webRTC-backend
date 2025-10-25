import User from "../models/user.model.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { generateToken } from "../utils/jwt.js";
import ApiError from "../utils/ApiError.js";

// ✅ Register user service
export const registerUser = async ({ firstName, lastName, email, password, gender, age, location }) => {
  // Check if email exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(400, "Email already registered.");
  }

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Create new user
  const newUser = await User.create({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    gender,
    age,
    location,
  });

  // Generate JWT token
  const token = generateToken({ id: newUser._id, email: newUser.email });

  return {
    token,
    user: {
      id: newUser._id,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
      gender: newUser.gender,
      age: newUser.age,
      location: newUser.location,
    },
  };
};

// ✅ Login user service
export const loginUser = async (email, password) => {
  // Find user by email
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(400, "Invalid email or password.");

  // Verify password
  const isPasswordValid = await verifyPassword(user.password, password);
  if (!isPasswordValid) throw new ApiError(400, "Invalid email or password.");

  // Generate JWT token
  const token = generateToken({ id: user._id, email: user.email });

  return {
    token,
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      gender: user.gender,
      age: user.age,
      location: user.location,
    },
  };
};