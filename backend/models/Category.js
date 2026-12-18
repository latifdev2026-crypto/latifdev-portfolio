const db = require('../config/database');

class Category{

    static getAllCategory = async ()=>{
        const [rows] = await db.query(`select * from categories`);
        return rows;
    }

    static getAllWithSkills = async () =>{
        const [rows] = await db.query(`
            SELECT c.id as category_id,
            c.name as category_name,
            s.id as skill_id,
            s.level as skill_level,
            s.name as skill_name,
            s.icon as skill_icon
            FROM categories c INNER JOIN skills s ON s.category_id = c.id
            ORDER BY c.id,s.id
        `);
        return rows;
    }

    static groupBYCategory = (rows)=>{
        const map = new Map();

        for(const row of rows){
            if(!map.has(row.category_id)){
                map.set(row.category_id,{
                    id:row.category_id,
                    name:row.category_name,
                    skills:[]
                });
            }
            if(row.skill_id){
                map.get(row.category_id).skills.push({
                    id:row.skill_id,
                    name:row.skill_name,
                    level:row.skill_level,
                    icon:row.skill_icon
                });
            }
        }
        return Array.from(map.values());
    }
}

module.exports = Category;