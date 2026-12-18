
const multer = require("multer");

const errorHandler = (err, req, res, next) => {
  console.error("Global Error:", {
    message: err.message,
    stack:
      process.env.NODE_ENV === "development"
        ? err.stack
        : undefined,
  });

  // Default status and message
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal server error.";

  // Invalid JSON sent to express.json()
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    statusCode = 400;
    message = "Invalid JSON format.";
  }

  // Multer errors
  if (err instanceof multer.MulterError) {
    statusCode = 400;

    if (err.code === "LIMIT_FILE_SIZE") {
      message = "File size exceeds the allowed limit.";
    } else if (err.code === "LIMIT_FILE_COUNT") {
      message = "Too many files uploaded.";
    } else if (err.code === "LIMIT_UNEXPECTED_FILE") {
      message = "Unexpected file field.";
    } else {
      message = "File upload failed.";
    } if (err.code === "INVALID_FILE_TYPE") {
      statusCode = 400;
      message = err.message;
    }
  }

  // MySQL duplicate entry
  if (err.code === "ER_DUP_ENTRY") {
    statusCode = 409;
    message = "A record with this value already exists.";
  }

  // MySQL foreign key constraint
  if (
    err.code === "ER_NO_REFERENCED_ROW_2" ||
    err.code === "ER_ROW_IS_REFERENCED_2"
  ) {
    statusCode = 409;
    message = "This operation conflicts with related records.";
  }

  // Never expose internal server details in production
  if (statusCode >= 500 && process.env.NODE_ENV === "production") {
    message = "Internal server error.";
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && statusCode >= 500
      ? { debug: err.message }
      : {}),
  });
};

const notFoundHandler = (req, res, next) => {
  const error = new Error(
    `Route not found: ${req.method} ${req.originalUrl}`
  );

  error.statusCode = 404;

  next(error);
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
