import api from "./api";

const experienceService = {
  getAll: async ({ signal } = {}) => {
    const response = await api.get("/experience", { signal });

    const result = response.data;

    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.data)) return result.data;

    return [];
  },
};

export default experienceService;