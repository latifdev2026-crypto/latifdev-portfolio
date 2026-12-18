
import api from "./api";

const profileService = {
  getPublicProfile: async () => {
    const response = await api.get("/profile");
    return response.data.data;
  },

  getProfileById: async (id) => {
    const response = await api.get(`/profile/${id}/profile`);
    return response.data.data;
  },

  updateProfile: async (id, profileData) => {
    const response = await api.put(
      `/profile/${id}`,
      profileData
    );

    return response.data.data;
  },
};

export default profileService;
