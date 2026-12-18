const Contact = require("../models/Contact");
const MessageService = require("../services/messageServices");

const createContact = async (req, res, next) => {
  // const contactData = {
  //   ...req.body,
  // };
  // try {
  //   if (
  //     !req.body.name ||
  //     !req.body.email ||
  //     !req.body.message ||
  //     !req.body.subject
  //   )
  //     return res.status(400).json({ error: "required fill the field" });
  //   const contact = await Contact.AddContact(contactData);
  //   res
  //     .status(201)
  //     .json({ message: "Your message send successfully!", contact });
  // } catch (error) {
  //   res.status(500).json({
  //     message: "Not Created!",
  //     error: error.message,
  //   });
  // }

  try {
    const contact = await MessageService.createMessage(req.body);
    res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      contact,
    });
  } catch (error) {
    next(error);
  }
};

const getAllContacts = async (req, res, next) => {
  try {
    // const contacts = await Contact.getContacts();
    const contacts = await MessageService.getAllMessage(req.query);
    res.status(200).json({
      success: true,
      data:contacts,
    });
  } catch (err) {
    next(err);
  }
};

const getStatus = async (req, res, next) => {
  try {
    const data = await MessageService.getStatus();
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req,res,next) => {
  try {
    const data = await MessageService.findById(req.params.id);
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

const markAsRead = async (req, res, next) => {
  try {
    const data = await MessageService.markAsReadMessage(req.params.id);
    res.status(200).json({
      success: true,
      message: "Message marked as read!",
      data,
    });
  } catch (error) {
    next(error);
  }
};

//change status bu admin
const updateStatus = async (req, res, next) => {
  try {
    const data = await MessageService.updateStatus(
      req.params.id,
      req.body.status,
    );
    res.status(200).json({
      success: true,
      message: "Message status updated!",
      data,
    });
  } catch (e) {
    next(e);
  }
};

const deleteMessage = async (req,res,next) => {
  try {
    await MessageService.removeMessage(req.params.id);
    res.status(200).json({
      success: true,
      message: "Message deleted successfully!",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createContact,
  getAllContacts,
  updateStatus,
  getById,
  getStatus,
  markAsRead,
  deleteMessage,
};
