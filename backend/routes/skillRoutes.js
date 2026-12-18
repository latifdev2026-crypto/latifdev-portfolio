const express = require('express');
const router = express.Router();

// Skills Routes
const skillsControler = require('../controllers/skillsControler');
router.get('/',(req,res,next)=>{
    req.query.is_active=true;
    next();
},
skillsControler.getAllSkills);

module.exports = router;