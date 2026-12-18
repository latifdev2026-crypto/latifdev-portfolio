
import api from "./api";

const messageService = {
  // Create a new contact message
  create: async (data) => {
    const response = await api.post("/contact", data);
    return response.data;
  },

  // Get all messages with optional filters and pagination
  getAll: async (params = {}) => {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(
        ([, value]) =>
          value !== "" && value !== null && value !== undefined
      )
    );

    const response = await api.get("/contact/all", {
      params: cleanParams,
    });

    return response.data.data;
  },

  // Get message statistics
  getStatus: async () => {
    const response = await api.get("/contact/stats");
    return response.data.data;
  },

  // Get a single message
  getById: async (id) => {
    const response = await api.get(`/contact/${id}/byId`);
    return response.data.data;
  },

  // Mark message as read
  markAsRead: async (id) => {
    const response = await api.patch(`/contact/${id}/read`);
    return response.data.data;
  },

  // Update message status
  updateStatus: async (id, status) => {
    const response = await api.patch(`/contact/${id}/update`, {
      status,
    });

    return response.data.data;
  },

  // Delete message
  delete: async (id) => {
    const response = await api.get(`/contact/${id}/delete`);
    return response.data;
  },
};

export default messageService;
