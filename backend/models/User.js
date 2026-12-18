const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    static createUser = async (userData) => {
        const { username, email, password, full_name, role } = userData;
        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            'INSERT INTO users (username, email, password, full_name,role) VALUES (?, ?, ?, ?, ?)',
            [username, email, hashedPassword, full_name, role]
        );

        return result.insertId;
    }


    static async findByEmail(email) {
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0] || null;
    }

    static async findByUsername(username) {
        const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        return rows[0];
    }


    static async findById(id) {
        const [rows] = await db.query(
            `SELECT
            id,
            username,
            email,
            full_name,
            role,
            created_at
         FROM users
         WHERE id = ?`,
            [id]
        );

        return rows[0] || null;
    }


    static async comparePassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}

module.exports = User;