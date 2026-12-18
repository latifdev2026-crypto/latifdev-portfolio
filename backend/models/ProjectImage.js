const db = require("../config/database");

class ProjectImage {
  // Get all images of a project
  static getByProjectId = async (projectId, connection = db) => {
    const [rows] = await connection.query(
      `SELECT
        id,
        project_id,
        image_url,
        cloudinary_public_id,
        sort_order,
        created_at
       FROM project_images
       WHERE project_id = ?
       ORDER BY sort_order ASC, id ASC`,
      [projectId]
    );

    return rows;
  };

  // Add multiple images
  static createMany = async (projectId, images, connection = db) => {
    if (!Array.isArray(images) || images.length === 0) {
      return {
        affectedRows: 0,
        insertId: null,
      };
    }

    const values = images.map((image, index) => [
      projectId,
      image.image_url,
      image.cloudinary_public_id ?? image.public_id ?? null,
      image.sort_order ?? index + 1,
    ]);

    const placeholders = values
      .map(() => "(?, ?, ?, ?)")
      .join(", ");

    const [result] = await connection.query(
      `INSERT INTO project_images
       (
         project_id,
         image_url,
         cloudinary_public_id,
         sort_order
       )
       VALUES ${placeholders}`,
      values.flat()
    );

    return {
      affectedRows: result.affectedRows,
      insertId: result.insertId,
    };
  };

  // Delete one image
  static deleteById = async (
    imageId,
    projectId,
    connection = db
  ) => {
    const [result] = await connection.query(
      `DELETE FROM project_images
       WHERE id = ? AND project_id = ?`,
      [imageId, projectId]
    );

    return result.affectedRows > 0;
  };

  // Delete all images of a project
  static deleteByProjectId = async (
    projectId,
    connection = db
  ) => {
    const [result] = await connection.query(
      `DELETE FROM project_images
       WHERE project_id = ?`,
      [projectId]
    );

    return result.affectedRows;
  };
}

module.exports = ProjectImage;