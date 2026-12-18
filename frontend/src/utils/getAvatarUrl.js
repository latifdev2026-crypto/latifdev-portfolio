const UPLOADS_URL = (
  import.meta.env.VITE_UPLOADS_URL ||
  "http://localhost:5000/uploads"
).replace(/\/$/, "");

const getAvatarUrl = (avatar) => {
  if (!avatar) return null;

  // Already a complete URL
  if (/^https?:\/\//i.test(avatar)) {
    return avatar;
  }

  // Remove an existing uploads prefix if present
  const filename = avatar
    .replace(/^\/?uploads\//, "")
    .replace(/^\/+/, "");

  return `${UPLOADS_URL}/${filename}`;
};

export default getAvatarUrl;