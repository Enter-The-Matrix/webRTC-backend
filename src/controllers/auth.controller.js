import { registerUser, loginUser } from "../services/auth.service.js";
import catchAsync from "../utils/catchAsync.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

// ✅ Register Controller
export const register = catchAsync(async (req, res, next) => {
  const { firstName, lastName, email, password, gender, age, location } = req.body;

  if (!firstName || !lastName || !email || !password || !gender || !age || !location) {
    throw new ApiError(400, "All required fields must be filled.");
  }

  // Register user and get token
  const { token, user } = await registerUser({
    firstName,
    lastName,
    email,
    password,
    gender,
    age,
    location,
  });

  // Send token along with user info
  res.status(201).json(ApiResponse.success("User registered successfully!", { token, user }, 201));
});

// ✅ Login Controller
export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required.");
  }

  const { token, user } = await loginUser(email, password);

  res
    .status(200)
    .json(ApiResponse.success("Login successful!", { token, user }));
});

// ✅ Forgot Password Controller (placeholder)
export const forgotPassword = catchAsync(async (req, res, next) => {
  const { email } = req.body;

  console.log("Forgot password requested for email:", email);

  res
    .status(200)
    .json(
      ApiResponse.success(
        "Forgot Password endpoint hit. Functionality not implemented yet.",
        null
      )
    );
});