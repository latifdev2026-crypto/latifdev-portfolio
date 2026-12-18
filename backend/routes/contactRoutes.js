const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

router.post('/',contactController.createContact);
router.get('/all',contactController.getAllContacts);
router.get('/stats',contactController.getStatus);
router.get('/:id/byId',contactController.getById)
router.patch('/:id/read',contactController.markAsRead);
router.patch('/:id/update',contactController.updateStatus);
router.get('/:id/delete',contactController.deleteMessage);

module.exports = router;
