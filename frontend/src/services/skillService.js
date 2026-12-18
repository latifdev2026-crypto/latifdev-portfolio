
import api from "./api";

// Skills API uses /api/category instead of /api/v1/category.
const getCategoryEndpoint = () => {
  const apiBaseURL = api.defaults.baseURL?.replace(/\/+$/, "");

  if (!apiBaseURL) {
    throw new Error("API base URL is not configured.");
  }

  // Convert /api/v1 to /api without changing the shared Axios instance.
  const apiRoot = apiBaseURL.replace(/\/v1$/, "");

  return `${apiRoot}/category`;
};

const skillService = {
  getAll: async ({ signal } = {}) => {
    const response = await api.get(getCategoryEndpoint(), {
      signal,
    });

    const data = response.data;

    if (!data?.success || !Array.isArray(data.result)) {
      throw new Error(
        data?.message || "Invalid skills API response."
      );
    }

    return data.result;
  },
};

export default skillService;
