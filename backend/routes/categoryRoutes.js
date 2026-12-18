const express = require('express');
const router = express.Router();

// Categories  Route...
const categoriesController = require('../controllers/categoriesController');

router.get('/all',categoriesController.getCategories);
router.get('/',categoriesController.getAllCategory);
router.get('/flat',categoriesController.getFlatList);


module.exports = router;