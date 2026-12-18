
const path = require("path");
const fs = require("fs/promises");
require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const db = require("../config/database");

const {
  uploadToCloudinary,
  deleteFromCloudinary,
} = require("../utils/cloudinaryUpload");

const UPLOADS_DIR = path.resolve(__dirname, "../uploads");
const CLOUDINARY_FOLDER = "latifdev/projects";

// Check whether an image URL belongs to the old local uploads folder
const getLocalImagePath = (imageUrl) => {
  if (
    typeof imageUrl !== "string" ||
    (!imageUrl.startsWith("/uploads/") &&
      !imageUrl.startsWith("uploads/"))
  ) {
    return null;
  }

  const filename = path.basename(imageUrl);

  if (!filename || filename === "." || filename === "..") {
    throw new Error(`Invalid local image path: ${imageUrl}`);
  }

  const filePath = path.resolve(UPLOADS_DIR, filename);

  if (path.dirname(filePath) !== UPLOADS_DIR) {
    throw new Error(`Unsafe local image path: ${imageUrl}`);
  }

  return filePath;
};

// Upload a local image to Cloudinary
const uploadLocalImage = async (imageUrl) => {
  const filePath = getLocalImagePath(imageUrl);

  if (!filePath) {
    return null;
  }

  const buffer = await fs.readFile(filePath);

  const uploaded = await uploadToCloudinary(
    { buffer },
    CLOUDINARY_FOLDER
  );

  return {
    image_url: uploaded.image_url,
    cloudinary_public_id: uploaded.public_id,
  };
};

// Delete newly uploaded images if database update fails
const cleanupUploadedImages = async (images) => {
  for (const image of images) {
    if (!image.cloudinary_public_id) continue;

    try {
      await deleteFromCloudinary(
        image.cloudinary_public_id
      );
    } catch (error) {
      console.error(
        "Cloudinary cleanup failed:",
        image.cloudinary_public_id,
        error.message
      );
    }
  }
};

// Migrate one project's main image and gallery
const migrateProject = async (connection, project) => {
  const uploadedImages = [];

  try {
    const [galleryImages] = await connection.query(
      `SELECT
        id,
        project_id,
        image_url,
        cloudinary_public_id
       FROM project_images
       WHERE project_id = ?
       ORDER BY sort_order ASC, id ASC`,
      [project.id]
    );

    let newMainImage = null;
    const newGalleryImages = [];

    // Migrate main image only when it is still local
    if (
      project.image_url &&
      !project.cloudinary_public_id &&
      getLocalImagePath(project.image_url)
    ) {
      newMainImage = await uploadLocalImage(
        project.image_url
      );

      if (newMainImage) {
        uploadedImages.push(newMainImage);
      }
    }

    // Migrate gallery images
    for (const image of galleryImages) {
      if (
        !image.image_url ||
        image.cloudinary_public_id ||
        !getLocalImagePath(image.image_url)
      ) {
        continue;
      }

      const uploaded = await uploadLocalImage(
        image.image_url
      );

      if (uploaded) {
        uploadedImages.push(uploaded);

        newGalleryImages.push({
          id: image.id,
          ...uploaded,
        });
      }
    }

    if (!newMainImage && newGalleryImages.length === 0) {
      console.log(
        `SKIPPED: ${project.title} (no local images to migrate)`
      );

      return "skipped";
    }

    // Update database records transactionally
    await connection.beginTransaction();

    try {
      if (newMainImage) {
        const [result] = await connection.query(
          `UPDATE projects
           SET image_url = ?,
               cloudinary_public_id = ?
           WHERE id = ?
             AND cloudinary_public_id IS NULL
             AND image_url = ?`,
          [
            newMainImage.image_url,
            newMainImage.cloudinary_public_id,
            project.id,
            project.image_url,
          ]
        );

        if (result.affectedRows !== 1) {
          throw new Error(
            `Main image record changed during migration for project ${project.id}`
          );
        }
      }

      for (const image of newGalleryImages) {
        const [result] = await connection.query(
          `UPDATE project_images
           SET image_url = ?,
               cloudinary_public_id = ?
           WHERE id = ?
             AND project_id = ?
             AND cloudinary_public_id IS NULL`,
          [
            image.image_url,
            image.cloudinary_public_id,
            image.id,
            project.id,
          ]
        );

        if (result.affectedRows !== 1) {
          throw new Error(
            `Gallery image ${image.id} could not be updated`
          );
        }
      }

      await connection.commit();

      console.log(
        `MIGRATED: ${project.title} | ${uploadedImages.length} image(s)`
      );

      return "migrated";
    } catch (error) {
      await connection.rollback();
      throw error;
    }
  } catch (error) {
    await cleanupUploadedImages(uploadedImages);

    console.error(
      `FAILED: ${project.title} (ID: ${project.id})`,
      error.message
    );

    return "failed";
  }
};

// Main migration
const runMigration = async () => {
  let connection;

  const summary = {
    totalProjects: 0,
    migrated: 0,
    skipped: 0,
    failed: 0,
  };

  try {
    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      throw new Error(
        "Cloudinary environment variables are missing."
      );
    }

    connection = await db.getConnection();

    console.log("Connected to database.");
    console.log("Starting project image migration...\n");

    const [projects] = await connection.query(
      `SELECT
        id,
        title,
        image_url,
        cloudinary_public_id
       FROM projects
       ORDER BY id ASC`
    );

    summary.totalProjects = projects.length;

    for (const project of projects) {
      const result = await migrateProject(
        connection,
        project
      );

      summary[result]++;
    }

    console.log("\n========== MIGRATION SUMMARY ==========");
    console.log(`Total projects: ${summary.totalProjects}`);
    console.log(`Migrated: ${summary.migrated}`);
    console.log(`Skipped: ${summary.skipped}`);
    console.log(`Failed: ${summary.failed}`);
    console.log("=======================================\n");

    if (summary.failed > 0) {
      process.exitCode = 1;
    }
  } catch (error) {
    console.error("Migration stopped:", error.message);
    process.exitCode = 1;
  } finally {
    if (connection) {
      connection.release();
    }

    await db.end();
  }
};

runMigration();
