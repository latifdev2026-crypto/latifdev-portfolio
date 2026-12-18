const db = require('../config/database');

class Experience{
    static getAll = async ()=>{
       const [result] = await db.query('select * from experiences');
       return result;
    }
}

module.exports = Experience;