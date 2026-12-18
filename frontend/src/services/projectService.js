
import api from "./api";

const getProjectsEndpoint = () => {
  const apiBaseURL = api.defaults.baseURL?.replace(/\/+$/, "");

  if (!apiBaseURL) {
    throw new Error("API base URL is not configured.");
  }

  const serverURL = apiBaseURL.replace(/\/api\/v1$/, "");

  return `${serverURL}/api/v1/projects`;
};

const normalizeTechnologies = (technologies) => {
  if (Array.isArray(technologies)) {
    return technologies;
  }

  if (typeof technologies !== "string" || !technologies.trim()) {
    return [];
  }

  try {
    const parsed = JSON.parse(technologies);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const normalizeImages = (images) => {
  if (!Array.isArray(images)) {
    return [];
  }

  return images
    .filter((image) => image?.image_url)
    .sort(
      (a, b) =>
        Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0)
    );
};

const normalizeProject = (project) => ({
  ...project,
  technologies: normalizeTechnologies(project.technologies),
  images: normalizeImages(project.images),
  featured: Boolean(Number(project.featured)),
});

const projectService = {
  getAll: async ({ signal } = {}) => {
    const response = await api.get(getProjectsEndpoint(), { signal });

    if (!Array.isArray(response.data)) {
      throw new Error("Invalid projects API response.");
    }

    return response.data.map(normalizeProject);
  },
};

export default projectService;
