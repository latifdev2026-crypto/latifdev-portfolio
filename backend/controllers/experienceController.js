const Experience = require('../models/Experience');

const getAllExperiences = async (req,res)=>{
    try{
        const experiences = await Experience.getAll();
        res.json(experiences);
    }catch(error){
        res.status(500).json({error:error.message});
    }
}

module.exports = {getAllExperiences};