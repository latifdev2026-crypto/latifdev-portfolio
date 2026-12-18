const Contact = require("../models/Contact");

const allowedStatus = ["new", "read", "replied", "archived"];

class MessageService {

static createMessage = async (data = {}) => {
  const name = data.name?.trim();
  const email = data.email?.trim().toLowerCase();
  const subject = data.subject?.trim();
  const message = data.message?.trim();

  // Required fields
  if (!name || !email || !subject || !message) {
    const error = new Error("All fields are required!");
    error.statusCode = 400;
    throw error;
  }

  // Name validation
  if (name.length > 100) {
    const error = new Error("Name must not exceed 100 characters.");
    error.statusCode = 400;
    throw error;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.length > 100 || !emailRegex.test(email)) {
    const error = new Error("Please provide a valid email address.");
    error.statusCode = 400;
    throw error;
  }

  // Subject validation
  if (subject.length > 200) {
    const error = new Error("Subject must not exceed 200 characters.");
    error.statusCode = 400;
    throw error;
  }

  // Message validation
  if (message.length > 10000) {
    const error = new Error("Message is too long!");
    error.statusCode = 400;
    throw error;
  }

  return Contact.AddContact({
    name,
    email,
    subject,
    message,
  });
};


  static getAllMessage = async (query) => {
    const page = Math.max(1, Number(query.page || 1));
    const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
    if (!Number.isInteger(page) || !Number.isInteger(limit)) {
      throw new Error("Invalid pagination values");
    }

    const status = query.status || "";
    if (status && !allowedStatus.includes(status)) {
      throw new Error("Invalid message status");
    }

    return Contact.getContacts({
      search: String(query.search || "").trim(),
      status,
      page,
      limit,
    });
  };

  static findById = async (id) => {
    const message = await Contact.getById(id);
    if (!message) {
      throw new Error("Message not found!");
    }

    return message;
  };

  static getStatus = async () => {
    return await Contact.getStatus();
  };

  static markAsReadMessage = async (id) => {
    await this.findById(id);
    return Contact.markAsRead(id);
  };

  static updateStatus = async (id, statusData) => {
    await this.findById(id);
    if (!allowedStatus.includes(statusData)) {
      throw new Error("Invalid message status");
    }

    return Contact.updateStatus(id, statusData);
  };

  static removeMessage = async (id) => {
    await this.findById(id);
    return  Contact.deleteMessage(id);
  };
}

module.exports = MessageService;
