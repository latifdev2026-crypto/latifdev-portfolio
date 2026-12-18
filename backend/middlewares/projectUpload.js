
const multer = require("multer");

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
    "Only JPG, PNG and WEBP images are allowed."
  );

  error.statusCode = 400;
  error.code = "INVALID_FILE_TYPE";

  return cb(error, false);
};

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 8,
  },
});

const projectUpload = (req, res, next) => {
  upload.array("images", 8)(req, res, (error) => {
    if (error) {
      return next(error);
    }

    next();
  });
};

module.exports = projectUpload;
