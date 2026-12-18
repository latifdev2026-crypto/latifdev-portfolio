
const db = require("../config/database");

class Profile {
  // Check whether the primary profile already exists
  static findAny = async () => {
    const [rows] = await db.query(
      "SELECT id FROM profiles ORDER BY id ASC LIMIT 1"
    );

    return rows[0] || null;
  };

  // Create the primary profile
  static createProfile = async (data) => {
    const {
      full_name,
      username,
      email,
      phone = null,
      bio = null,
      location = null,
      website = null,
      avatar = null,
      cloudinary_public_id = null,
      role = null,
      headline = null,
      github_url = null,
      linkedin_url = null,
      instagram_url = null,
      cv_url = null,
    } = data;

    const [result] = await db.query(
      `INSERT INTO profiles (
        full_name,
        username,
        email,
        phone,
        bio,
        location,
        website,
        avatar,
        cloudinary_public_id,
        role,
        headline,
        github_url,
        linkedin_url,
        instagram_url,
        cv_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        full_name,
        username,
        email,
        phone,
        bio,
        location,
        website,
        avatar,
        cloudinary_public_id,
        role,
        headline,
        github_url,
        linkedin_url,
        instagram_url,
        cv_url,
      ]
    );

    return result.insertId;
  };

  // Get public profile
  static findPublic = async () => {
    const [rows] = await db.query(`
      SELECT
        id,
        full_name,
        username,
        email,
        phone,
        bio,
        location,
        website,
        avatar,
        role,
        headline,
        github_url,
        linkedin_url,
        instagram_url,
        cv_url
      FROM profiles
      WHERE is_public = TRUE
      ORDER BY id DESC
      LIMIT 1
    `);

    return rows[0] || null;
  };

  // Get profile by ID
  static findById = async (profileId) => {
    const [rows] = await db.query(
      `SELECT
        id,
        full_name,
        username,
        email,
        phone,
        bio,
        location,
        website,
        avatar,
        cloudinary_public_id,
        role,
        headline,
        github_url,
        linkedin_url,
        instagram_url,
        cv_url,
        is_public
      FROM profiles
      WHERE id = ?
      LIMIT 1`,
      [profileId]
    );

    return rows[0] || null;
  };

  // Update profile dynamically
  static updateProfile = async (profileId, data) => {
    const allowedFields = [
      "full_name",
      "username",
      "email",
      "phone",
      "bio",
      "location",
      "website",
      "avatar",
      "cloudinary_public_id",
      "role",
      "headline",
      "github_url",
      "linkedin_url",
      "instagram_url",
      "cv_url",
      "is_public",
    ];

    const updates = [];
    const values = [];

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(data, field)) {
        updates.push(`${field} = ?`);
        values.push(data[field]);
      }
    }

    if (updates.length === 0) {
      return false;
    }

    values.push(profileId);

    await db.query(
      `UPDATE profiles
       SET ${updates.join(", ")}
       WHERE id = ?`,
      values
    );

    return true;
  };
}

module.exports = Profile;
