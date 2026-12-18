const Skill = require('../models/Skills');
const db = require('../config/database');

const allowed_category = [
    'Frontend',
    'Backend',
    'Database',
    'Tools',
    'Other'
];

const toBoolean=(value,defaultValue=true)=>{
    if(value===undefined || value=== null || value ===''){
        return defaultValue;
    }
    if(value === true || value === 1 || value === '1' || value === 'true'){
        return true;
    }

    if(value === false || value === 0 || value === '0' || value === 'false'){
        return false;
    }
    throw new Error('Invalid is_active value');
}

const normalizeSkill = (data)=>{
    const name = String(data.name || "").trim();
    const category = data.category || 'Other';
    const proficiency = Number(data.proficiency);
    const sorOrder = Number(data.sort_order ?? 0);
    if(!name){
        throw new Error('Skill name is required')
    }

    if(!allowed_category.includes(category)){
        throw new Error('Invalid skill category');
    }

    if(!Number.isInteger(proficiency) || proficiency < 0 || proficiency > 100){
        throw new Error('Skill level must be between 0 and 100');
    }

    if(!Number.isInteger(sorOrder) || sorOrder < 0){
        throw new Error('Sort order must be a non-negative integer')
    }

    return {
        name,
        category,
        proficiency,
        icon:data.icon?.trim() || null,
        is_active:toBoolean(data.is_active),
        sort_order:sorOrder
    }

}

const getAllSkills = async (req,res,next)=>{
    try{
        const [categories] = await Skill.getSkills();
        for(let i=0;i<categories.length;i++){
            const [skills] = await db.query(`select * from skills where category_id=?`,[categories[i].id]);
            categories[i].skills = skills;
        }
        res.status(200).json({
            success:true,
            categories
        })
    }catch(error){
        next(error);
    }
}

module.exports = {getAllSkills};