const db = require("../config/database");

class Project {
  // Get all published projects
  static getPublishedProjects = async () => {
    const [rows] = await db.query(
      `SELECT *
       FROM projects
       WHERE status = ?
       ORDER BY created_at DESC`,
      ["published"]
    );

    return rows;
  };

  // Get one published project
  static getPublishedProjectById = async (id) => {
    const [rows] = await db.query(
      `SELECT *
       FROM projects
       WHERE id = ? AND status = ?`,
      [id, "published"]
    );

    return rows[0] || null;
  };

  // Get project statistics
  static getStatus = async () => {
    const [rows] = await db.query(`
      SELECT
        COUNT(*) AS total_projects,
        SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END) AS published_projects,
        SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) AS draft_projects,
        SUM(CASE WHEN featured = true THEN 1 ELSE 0 END) AS featured_projects
      FROM projects
    `);

    return rows[0] || null;
  };

  // Get project by ID with optional row locking
  static getProjectById = async (
    id,
    connection = db,
    lock = false
  ) => {
    const [rows] = await connection.query(
      `SELECT *
       FROM projects
       WHERE id = ?
       ${lock ? "FOR UPDATE" : ""}`,
      [id]
    );

    return rows[0] || null;
  };

  // Create project and images using transaction
  static create = async (projectData, images = []) => {
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      const {
        title,
        description,
        technologies,
        image_url,
        cloudinary_public_id,
        project_url,
        github_url,
        category,
        featured,
        status,
      } = projectData;

      // Create project
      const [projectResult] = await connection.query(
        `INSERT INTO projects
        (
          title,
          description,
          technologies,
          image_url,
          cloudinary_public_id,
          project_url,
          github_url,
          category,
          featured,
          status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          title,
          description ?? null,
          JSON.stringify(technologies ?? []),
          image_url ?? null,
          cloudinary_public_id ?? null,
          project_url ?? null,
          github_url ?? null,
          category ?? null,
          featured === true ||
          featured === "true" ||
          featured === 1 ||
          featured === "1"
            ? 1
            : 0,
          status ?? "draft",
        ]
      );

      const projectId = projectResult.insertId;

      // Save all project images
      if (images.length > 0) {
        const values = images.map((image, index) => [
          projectId,
          image.image_url,
          image.cloudinary_public_id ?? image.public_id ?? null,
          image.sort_order ?? index,
        ]);

        const placeholders = values
          .map(() => "(?, ?, ?, ?)")
          .join(", ");

        await connection.query(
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
      }

      await connection.commit();

      return projectId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  };

  // Update project
  static updateProject = async (id, projectData, connection = db) => {
    const allowedFields = [
      "title",
      "description",
      "technologies",
      "image_url",
      "cloudinary_public_id",
      "project_url",
      "github_url",
      "category",
      "featured",
      "status",
    ];

    const updates = [];
    const values = [];

    for (const field of allowedFields) {
      if (!Object.prototype.hasOwnProperty.call(projectData, field)) {
        continue;
      }

      let value = projectData[field];

      if (field === "technologies") {
        value = JSON.stringify(
          Array.isArray(value) ? value : []
        );
      }

      if (field === "featured") {
        value =
          value === true ||
          value === "true" ||
          value === 1 ||
          value === "1"
            ? 1
            : 0;
      }

      updates.push(`\`${field}\` = ?`);
      values.push(value);
    }

    if (updates.length === 0) {
      return false;
    }

    values.push(id);

    const [result] = await connection.query(
      `UPDATE projects
       SET ${updates.join(", ")}
       WHERE id = ?`,
      values
    );

    return result.affectedRows > 0;
  };

  // Delete project
  static deleteProject = async (id, connection = db) => {
    const [result] = await connection.query(
      `DELETE FROM projects
       WHERE id = ?`,
      [id]
    );

    return result.affectedRows > 0;
  };
}

module.exports = Project;