
const express = require("express");
const router = express.Router();

const authenticated = require("../middlewares/authenticate");
const authorize = require("../middlewares/authorize");
const projectUpload = require("../middlewares/projectUpload");
const validateProject = require("../middlewares/validateProject");

const asyncHandler = require("../utils/asyncHandler");
const projectController = require("../controllers/projectsController");


// Admin routes
router.get(
  "/stats",
  authenticated,
  authorize("admin"),
  asyncHandler(projectController.getStatus)
);

// Public route: Get project by ID
router.get("/:id", asyncHandler(projectController.getProject));
// Public routes
router.get(
  "/",
  asyncHandler(projectController.getAllProjects)
);

router.post(
  "/create",
  authenticated,
  authorize("admin"),
  projectUpload,
  validateProject(),
  asyncHandler(projectController.createProject)
);

router.put(
  "/update/:id",
  authenticated,
  authorize("admin"),
  projectUpload,
  validateProject({ partial: true }),
  asyncHandler(projectController.updateProject)
);

router.delete(
  "/:id",
  authenticated,
  authorize("admin"),
  asyncHandler(projectController.deleteProject)
);

module.exports = router;
