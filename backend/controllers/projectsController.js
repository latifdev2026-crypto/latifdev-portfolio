
const db = require("../config/database");
const Project = require("../models/Project");
const ProjectImage = require("../models/ProjectImage");

const {
  uploadToCloudinary,
  deleteFromCloudinary,
} = require("../utils/cloudinaryUpload");

const path = require("path");
const fs = require("fs");

// Validate project ID
const validateProjectId = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({
      success: false,
      message: "Invalid project ID.",
    });

    return null;
  }

  return id;
};

// Upload files to Cloudinary
const uploadProjectImages = async (files = []) => {
  const uploadedImages = [];

  try {
    for (const file of files) {
      const image = await uploadToCloudinary(
        file,
        "latifdev/projects"
      );

      uploadedImages.push(image);
    }

    return uploadedImages;
  } catch (error) {
    await cleanupCloudinaryImages(uploadedImages);
    throw error;
  }
};

// Delete newly uploaded Cloudinary images
const cleanupCloudinaryImages = async (images = []) => {
  for (const image of images) {
    if (!image.public_id) continue;

    try {
      await deleteFromCloudinary(image.public_id);
    } catch (error) {
      console.error("Cloudinary cleanup failed:", {
        public_id: image.public_id,
        message: error.message,
      });
    }
  }
};

// Delete Cloudinary images and report failures
const deleteCloudinaryImages = async (images = []) => {
  const failedImages = [];

  const publicIds = [
    ...new Set(
      images
        .map((image) => image.cloudinary_public_id)
        .filter(Boolean)
    ),
  ];

  for (const publicId of publicIds) {
    try {
      await deleteFromCloudinary(publicId);
    } catch (error) {
      failedImages.push(publicId);

      console.error("Cloudinary image deletion failed:", {
        publicId,
        message: error.message,
      });
    }
  }

  return failedImages;
};

// Resolve only files belonging to the local uploads directory
const getLocalUploadPath = (imageUrl) => {
  if (
    typeof imageUrl !== "string" ||
    (!imageUrl.startsWith("/uploads/") &&
      !imageUrl.startsWith("uploads/"))
  ) {
    return null;
  }

  const filename = path.basename(imageUrl);

  if (!filename || filename === "." || filename === "..") {
    return null;
  }

  const uploadsDir = path.resolve(__dirname, "..", "uploads");
  const filePath = path.resolve(uploadsDir, filename);

  if (path.dirname(filePath) !== uploadsDir) {
    return null;
  }

  return filePath;
};

// Delete legacy local image files
const deleteLocalImageFiles = async (imageUrls = []) => {
  const failedFiles = [];

  for (const imageUrl of imageUrls) {
    const imagePath = getLocalUploadPath(imageUrl);

    if (!imagePath) continue;

    try {
      await fs.promises.unlink(imagePath);
    } catch (error) {
      if (error.code !== "ENOENT") {
        failedFiles.push(imageUrl);

        console.error("Local image deletion failed:", {
          imageUrl,
          message: error.message,
        });
      }
    }
  }

  return failedFiles;
};

// Delete all stored images after database commit
const cleanupStoredImages = async (images = []) => {
  const failedCloudinaryImages =
    await deleteCloudinaryImages(images);

  const localImageUrls = images
    .filter((image) => !image.cloudinary_public_id)
    .map((image) => image.image_url)
    .filter(Boolean);

  const failedLocalImages =
    await deleteLocalImageFiles(localImageUrls);

  return [
    ...failedCloudinaryImages,
    ...failedLocalImages,
  ];
};

// GET all published projects
const getAllProjects = async (req, res, next) => {
  try {
    const projects = await Project.getPublishedProjects();

    const projectsWithImages = await Promise.all(
      projects.map(async (project) => {
        const images = await ProjectImage.getByProjectId(
          project.id
        );

        return {
          ...project,
          images,
        };
      })
    );

    return res.status(200).json(projectsWithImages);
  } catch (error) {
    next(error);
  }
};

// GET project statistics
const getStatus = async (req, res) => {
  const status = await Project.getStatus();

  return res.status(200).json(status);
};

// GET single published project with gallery
const getProject = async (req, res) => {
  const id = validateProjectId(req, res);

  if (id === null) return;

  const project = await Project.getPublishedProjectById(id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: "Project not found.",
    });
  }

  const images = await ProjectImage.getByProjectId(id);

  return res.status(200).json({
    ...project,
    images,
  });
};

// CREATE project with Cloudinary images
const createProject = async (req, res) => {
  const files = req.files || [];

  let uploadedImages = [];
  let projectCreated = false;

  try {
    if (files.length > 8) {
      return res.status(400).json({
        success: false,
        message: "A project cannot have more than 8 images.",
      });
    }

    // Upload images to Cloudinary
    uploadedImages = await uploadProjectImages(files);

    // First image is the main image
    const mainImage = uploadedImages[0] || null;

    // Remaining images belong to the gallery
    const galleryImages = uploadedImages.slice(1).map(
      (image, index) => ({
        image_url: image.image_url,
        cloudinary_public_id: image.public_id,
        sort_order: index + 1,
      })
    );

    const projectData = {
      ...req.body,
      image_url: mainImage?.image_url || null,
      cloudinary_public_id: mainImage?.public_id || null,
    };

    console.log("Cloudinary upload result:", uploadedImages);
    // Save project and gallery transactionally
    const projectId = await Project.create(
      projectData,
      galleryImages
    );

    projectCreated = true;

    const project = await Project.getProjectById(projectId);
    const images = await ProjectImage.getByProjectId(projectId);

    return res.status(201).json({
      success: true,
      message: "Project created successfully.",
      project: {
        ...project,
        images,
      },
    });
  } catch (error) {
    // Remove Cloudinary files if database creation failed
    if (!projectCreated) {
      await cleanupCloudinaryImages(uploadedImages);
    }

    throw error;
  }
};

// UPDATE project and replace images
const updateProject = async (req, res) => {
  const id = validateProjectId(req, res);
  const files = req.files || [];

  if (id === null) return;

  let connection;
  let transactionCommitted = false;

  let uploadedImages = [];
  let oldImages = [];

  try {
    connection = await db.getConnection();

    // 1. Start transaction
    await connection.beginTransaction();

    // 2. Lock project row
    const existingProject = await Project.getProjectById(
      id,
      connection,
      true
    );

    if (!existingProject) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    // 3. Validate image limit
    if (files.length > 8) {
      await connection.rollback();

      return res.status(400).json({
        success: false,
        message: "A project cannot have more than 8 images.",
        newImages: files.length,
        maximumImages: 8,
      });
    }

    // 4. Prepare project data
    const { image_url, ...bodyData } = req.body || {};
    const projectData = { ...bodyData };

    // 5. Upload new images if provided
    if (files.length > 0) {
      uploadedImages = await uploadProjectImages(files);

      const mainImage = uploadedImages[0];

      projectData.image_url = mainImage.image_url;
      projectData.cloudinary_public_id = mainImage.public_id;

      // Read existing gallery using transaction connection
      const oldGallery = await ProjectImage.getByProjectId(
        id,
        connection
      );

      oldImages = [
        {
          image_url: existingProject.image_url,
          cloudinary_public_id:
            existingProject.cloudinary_public_id,
        },
        ...oldGallery,
      ].filter((image) => image.image_url);
    }

    const hasProjectUpdates =
      Object.keys(projectData).length > 0;

    if (!hasProjectUpdates && files.length === 0) {
      await connection.rollback();

      return res.status(400).json({
        success: false,
        message: "No changes provided.",
      });
    }

    // 6. Update project information
    if (hasProjectUpdates) {
      await Project.updateProject(
        id,
        projectData,
        connection
      );
    }

    // 7. Replace all project images
    if (files.length > 0) {
      await ProjectImage.deleteByProjectId(
        id,
        connection
      );

      const galleryImages = uploadedImages
        .slice(1)
        .map((image, index) => ({
          image_url: image.image_url,
          cloudinary_public_id: image.public_id,
          sort_order: index + 1,
        }));

      if (galleryImages.length > 0) {
        await ProjectImage.createMany(
          id,
          galleryImages,
          connection
        );
      }
    }

    // 8. Commit transaction
    await connection.commit();
    transactionCommitted = true;

    // 9. Delete old images after successful commit
    const failedFiles =
      files.length > 0
        ? await cleanupStoredImages(oldImages)
        : [];

    // 10. Return updated project
    const updatedProject = await Project.getProjectById(id);
    const updatedImages = await ProjectImage.getByProjectId(id);

    return res.status(200).json({
      success: true,
      message:
        failedFiles.length > 0
          ? "Project updated, but some old images could not be removed."
          : "Project and images updated successfully.",
      cleanupFailed: failedFiles.length > 0,
      failedFiles,
      project: {
        ...updatedProject,
        images: updatedImages,
      },
    });
  } catch (error) {
    if (connection && !transactionCommitted) {
      await connection.rollback();
    }

    // Only remove newly uploaded images if DB transaction failed
    if (!transactionCommitted) {
      await cleanupCloudinaryImages(uploadedImages);
    }

    throw error;
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

// DELETE project and all its images
const deleteProject = async (req, res) => {
  const id = validateProjectId(req, res);

  if (id === null) return;

  let connection;
  let transactionCommitted = false;

  let imagesToDelete = [];

  try {
    connection = await db.getConnection();

    // 1. Start transaction
    await connection.beginTransaction();

    // 2. Lock project row
    const existingProject = await Project.getProjectById(
      id,
      connection,
      true
    );

    if (!existingProject) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    // 3. Collect all images before deletion
    const galleryImages = await ProjectImage.getByProjectId(
      id,
      connection
    );

    imagesToDelete = [
      {
        image_url: existingProject.image_url,
        cloudinary_public_id:
          existingProject.cloudinary_public_id,
      },
      ...galleryImages,
    ].filter((image) => image.image_url);

    // 4. Delete project and related gallery records
    const deleted = await Project.deleteProject(
      id,
      connection
    );

    if (!deleted) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    // 5. Commit database transaction
    await connection.commit();
    transactionCommitted = true;

    // 6. Delete Cloudinary and legacy local images
    const failedFiles = await cleanupStoredImages(
      imagesToDelete
    );

    // 7. Return response
    return res.status(200).json({
      success: true,
      message:
        failedFiles.length > 0
          ? "Project deleted, but some images could not be removed."
          : "Project and its images deleted successfully.",
      cleanupFailed: failedFiles.length > 0,
      failedFiles,
    });
  } catch (error) {
    if (connection && !transactionCommitted) {
      await connection.rollback();
    }

    throw error;
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

module.exports = {
  getAllProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  getStatus,
};
