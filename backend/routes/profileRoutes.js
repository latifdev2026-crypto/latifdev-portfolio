
const express = require("express");

const router = express.Router();

const profileController = require("../controllers/profileController");
const handleAvatarUpload = require("../middlewares/uploads");
const authMiddleware = require("../middlewares/authenticate");

router.get("/", profileController.getPublicProfile);

router.get(
  "/:id/profile",
  profileController.getProfileById
);

// Existing creation route
router.post(
  "/",
  authMiddleware,
  handleAvatarUpload,
  profileController.createProfile
);

// Update profile
router.put(
  "/:id",
  authMiddleware,
  handleAvatarUpload,
  profileController.updateProfile
);

module.exports = router;
