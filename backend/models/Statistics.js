
const db = require("../config/database");

class Statistics {
  static async getPortfolioStatistics() {
    const [rows] = await db.query(`
      SELECT
        COUNT(*) AS totalProjects,
        COALESCE(SUM(status = 'published'), 0) AS publishedProjects,
        COALESCE(SUM(status = 'draft'), 0) AS draftProjects,
        COALESCE(SUM(status = 'archived'), 0) AS archivedProjects,
        COALESCE(
          SUM(status = 'published' AND featured = 1),
          0
        ) AS featuredProjects
      FROM projects
    `);

    const result = rows[0];

    return {
      totalProjects: Number(result.totalProjects),
      publishedProjects: Number(result.publishedProjects),
      draftProjects: Number(result.draftProjects),
      archivedProjects: Number(result.archivedProjects),
      featuredProjects: Number(result.featuredProjects),
    };
  }
}

module.exports = Statistics;
