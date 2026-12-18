
const fs = require("fs");

const allowedStatuses = ["draft", "published", "archived"];

const isValidUrl = (value) => {
  if (!value) return true;

  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
};

// Remove uploaded files if validation fails
const cleanupUploadedFiles = (req) => {
  const files = req.files || [];

  for (const file of files) {
    if (!file.path) continue;

    fs.unlink(file.path, (error) => {
      if (error && error.code !== "ENOENT") {
        console.error("Invalid upload cleanup failed:", error);
      }
    });
  }
};

const validateProject = ({ partial = false } = {}) => {
  return (req, res, next) => {
    const errors = [];
    const body = req.body || {};

    // Title
    if (!partial || Object.hasOwn(body, "title")) {
      if (
        typeof body.title !== "string" ||
        !body.title.trim()
      ) {
        errors.push("Project title is required.");
      } else if (body.title.trim().length > 100) {
        errors.push("Title cannot exceed 100 characters.");
      } else {
        body.title = body.title.trim();
      }
    }

    // Description
    if (Object.hasOwn(body, "description")) {
      if (typeof body.description !== "string") {
        errors.push("Description must be a string.");
      }
    }

    // Technologies
    if (Object.hasOwn(body, "technologies")) {
      try {
        let technologies = body.technologies;

        if (typeof technologies === "string") {
          technologies = JSON.parse(technologies);
        }

        if (
          !Array.isArray(technologies) ||
          !technologies.every(
            (item) =>
              typeof item === "string" && item.trim().length > 0
          )
        ) {
          errors.push(
            "Technologies must be an array of non-empty strings."
          );
        } else {
          body.technologies = technologies.map((item) =>
            item.trim()
          );
        }
      } catch {
        errors.push(
          "Technologies must contain valid JSON array data."
        );
      }
    }

    // Project URL and GitHub URL
    for (const field of ["project_url", "github_url"]) {
      if (Object.hasOwn(body, field)) {
        const value = body[field];

        if (
          typeof value !== "string" ||
          value.length > 255 ||
          !isValidUrl(value)
        ) {
          errors.push(
            `${field} must be a valid HTTP or HTTPS URL.`
          );
        }
      }
    }

    // Category
    if (Object.hasOwn(body, "category")) {
      if (
        typeof body.category !== "string" ||
        body.category.length > 50
      ) {
        errors.push(
          "Category must be a string with at most 50 characters."
        );
      }
    }

    // Featured
    if (Object.hasOwn(body, "featured")) {
      const value = body.featured;

      if (
        ![
          true,
          false,
          0,
          1,
          "0",
          "1",
          "true",
          "false",
        ].includes(value)
      ) {
        errors.push("Featured must be true, false, 0 or 1.");
      } else {
        body.featured =
          value === true ||
          value === 1 ||
          value === "1" ||
          value === "true"
            ? 1
            : 0;
      }
    }

    // Status
    if (Object.hasOwn(body, "status")) {
      if (!allowedStatuses.includes(body.status)) {
        errors.push(
          "Status must be draft, published or archived."
        );
      }
    }

    // Maximum image count
    if (req.files && req.files.length > 8) {
      errors.push("A project cannot have more than 8 images.");
    }

    // Return validation errors
    if (errors.length > 0) {
      cleanupUploadedFiles(req);

      return res.status(400).json({
        success: false,
        message: "Project validation failed.",
        errors,
      });
    }

    req.body = body;
    next();
  };
};

module.exports = validateProject;
