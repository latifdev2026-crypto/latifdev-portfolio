
const Profile = require("../models/Profile");
const fs = require("fs/promises");
const path = require("path");

const {
  uploadToCloudinary,
  deleteFromCloudinary,
} = require("../utils/cloudinaryUpload");

const uploadDir = path.join(__dirname, "..", "uploads");

// Delete a legacy local avatar safely
const deleteAvatarFile = async (filename) => {
  if (!filename) return;

  if (
    filename.startsWith("http://") ||
    filename.startsWith("https://") ||
    path.isAbsolute(filename)
  ) {
    return;
  }

  const safeFilename = path.basename(filename);

  if (safeFilename !== filename) return;

  try {
    await fs.unlink(path.join(uploadDir, safeFilename));
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Avatar deletion error:", error);
    }
  }
};

// Delete old avatar from its storage provider
const deleteOldAvatar = async (profile) => {
  if (profile.cloudinary_public_id) {
    try {
      await deleteFromCloudinary(profile.cloudinary_public_id);
    } catch (error) {
      console.error("Old Cloudinary avatar deletion error:", error);
    }

    return;
  }

  // Legacy local avatar
  if (
    profile.avatar &&
    !profile.avatar.startsWith("http://") &&
    !profile.avatar.startsWith("https://")
  ) {
    await deleteAvatarFile(profile.avatar);
  }
};

// Get public profile
const getPublicProfile = async (req, res) => {
  try {
    const profile = await Profile.findPublic();

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("Get public profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile",
    });
  }
};

// Create profile
const createProfile = async (req, res) => {
  let uploadedAvatar = null;

  try {
    const {
      full_name,
      username,
      email,
      phone,
      bio,
      location,
      website,
      role,
      headline,
      github_url,
      linkedin_url,
      instagram_url,
      cv_url,
    } = req.body;

    if (!full_name || !username || !email) {
      return res.status(400).json({
        success: false,
        message: "Full name, username and email are required",
      });
    }

    const existingProfile = await Profile.findAny();

    if (existingProfile) {
      return res.status(409).json({
        success: false,
        message: "A profile already exists. Please update it instead.",
        data: { id: existingProfile.id },
      });
    }

    if (req.file) {
      uploadedAvatar = await uploadToCloudinary(
        req.file,
        "latifdev/profile"
      );
    }

    const profileId = await Profile.createProfile({
      full_name,
      username,
      email,
      phone,
      bio,
      location,
      website,
      role,
      headline,
      github_url,
      linkedin_url,
      instagram_url,
      cv_url,
      avatar: uploadedAvatar?.image_url || null,
      cloudinary_public_id: uploadedAvatar?.public_id || null,
    });

    const profile = await Profile.findById(profileId);

    return res.status(201).json({
      success: true,
      message: "Profile created successfully",
      data: profile,
    });
  } catch (error) {
    console.error("Create profile error:", error);

    if (uploadedAvatar?.public_id) {
      try {
        await deleteFromCloudinary(uploadedAvatar.public_id);
      } catch (cleanupError) {
        console.error("New avatar cleanup error:", cleanupError);
      }
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create profile",
    });
  }
};

// Get profile by ID
const getProfileById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid profile ID",
      });
    }

    const profile = await Profile.findById(Number(id));

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("Get profile by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile",
    });
  }
};

// Update profile
const updateProfile = async (req, res) => {
  let uploadedAvatar = null;
  let databaseUpdated = false;

  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid profile ID",
      });
    }

    const profileId = Number(id);
    const profile = await Profile.findById(profileId);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    const {
      full_name,
      username,
      email,
      phone,
      bio,
      location,
      website,
      role,
      headline,
      github_url,
      linkedin_url,
      instagram_url,
      cv_url,
      is_public,
    } = req.body;

    const updateData = {
      full_name,
      username,
      email,
      phone,
      bio,
      location,
      website,
      role,
      headline,
      github_url,
      linkedin_url,
      instagram_url,
      cv_url,
      is_public,
    };

    for (const key of Object.keys(updateData)) {
      if (updateData[key] === undefined) {
        delete updateData[key];
      }
    }

    // Upload new avatar if provided
    if (req.file) {
      uploadedAvatar = await uploadToCloudinary(
        req.file,
        "latifdev/profile"
      );

      updateData.avatar = uploadedAvatar.image_url;
      updateData.cloudinary_public_id = uploadedAvatar.public_id;
    }

    const updated = await Profile.updateProfile(
      profileId,
      updateData
    );

    if (!updated) {
      if (uploadedAvatar?.public_id) {
        await deleteFromCloudinary(uploadedAvatar.public_id);
        uploadedAvatar = null;
      }

      return res.status(400).json({
        success: false,
        message: "No profile fields were provided for update",
      });
    }

    databaseUpdated = true;

    if (uploadedAvatar) {
      await deleteOldAvatar(profile);
    }

    const updatedProfile = await Profile.findById(profileId);

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedProfile,
    });
  } catch (error) {
    console.error("Update profile error:", error);

    // Roll back newly uploaded image if database update failed
    if (uploadedAvatar?.public_id && !databaseUpdated) {
      try {
        await deleteFromCloudinary(uploadedAvatar.public_id);
      } catch (cleanupError) {
        console.error("New avatar cleanup error:", cleanupError);
      }
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};

module.exports = {
  createProfile,
  getPublicProfile,
  getProfileById,
  updateProfile,
};
