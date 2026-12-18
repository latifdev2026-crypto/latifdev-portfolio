
const multer = require("multer");

// Memory storage is used only for profile avatar uploads.
// Project uploads use their own separate middleware.
const storage = multer.memoryStorage();

// Allowed image formats
const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const fileFilter = (req, file, cb) => {
  if (allowedTypes.includes(file.mimetype)) {
    return cb(null, true);
  }

  const error = new Error(
    "Only JPG, JPEG, PNG and WEBP images are allowed"
  );

  error.code = "INVALID_FILE_TYPE";

  return cb(error, false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
});

// Centralized Multer error handler
const handleAvatarUpload = (req, res, next) => {
  upload.single("avatar")(req, res, (error) => {
    if (!error) {
      return next();
    }

    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message: "Avatar size must not exceed 5MB",
        });
      }

      if (error.code === "LIMIT_FILE_COUNT") {
        return res.status(400).json({
          success: false,
          message: "Only one avatar can be uploaded",
        });
      }

      return res.status(400).json({
        success: false,
        message: "Avatar upload failed",
      });
    }

    return res.status(400).json({
      success: false,
      message: error.message || "Invalid avatar file",
    });
  });
};

module.exports = handleAvatarUpload;
