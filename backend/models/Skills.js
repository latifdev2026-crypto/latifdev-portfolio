const db = require('../config/database');

class Skill {
    static getSkills = async () => {
        const [rows] = await db.query(`SELECT * FROM categories`);
        return rows;

        // const [rows] = await db.query('SELECT * FROM skills ORDER BY category, proficiency DESC');
        // return rows;
    }

    static findById = async (id) => {
        const [rows] = await db.query(`SELECT * FROM skills WHERE id=?`, [id]);
        return rows[0] || null;
    }

    static createSkill = async (data) => {
        const { name, category, proficiency, icon, is_active, sort_order } = data;
        const [result] = await db.query(`insert into skills (name,category,proficiency,icon,is_active,sort_order)
            values(?,?,?,?,?,?)`,
            [name, category, proficiency, icon, is_active, sort_order]);
        return result.insertId;
    }

    static deleteSkill = async(id)=>{
        const [result] = await db.query('delete from skills where id=?',[id]);
        return result.affectedRows > 0;
    }
}

module.exports = Skill;