import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json(ApiResponse.error(message, statusCode, err.errors || null));
};

export default errorHandler;