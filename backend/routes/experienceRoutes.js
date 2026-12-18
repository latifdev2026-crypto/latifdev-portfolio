const express = require('express');
const router = express.Router();
const routesExperience = require('../controllers/experienceController');

router.get('/',routesExperience.getAllExperiences);

module.exports = router;