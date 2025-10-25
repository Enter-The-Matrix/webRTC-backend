import User from "../models/user.model.js";
import catchAsync from "../utils/catchAsync.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

// ✅ Get all users except the logged-in user
export const getAllUsers = catchAsync(async (req, res, next) => {
  if (!req.user) {
    throw new ApiError(401, "Unauthorized");
  }

  // Exclude the logged-in user
  const users = await User.find({ _id: { $ne: req.user._id } }).select(
    "-password -__v"
  );

  if (!users || users.length === 0) {
    throw new ApiError(404, "No other users found.");
  }

  res.status(200).json(
    ApiResponse.success("Users retrieved successfully", users)
  );
});