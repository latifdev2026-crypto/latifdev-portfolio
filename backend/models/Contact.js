const db = require('../config/database');

class Contact {
  static AddContact = async (contactData) => {
    const { name, email, subject, message, is_read = 0 } = contactData;
    const [contact] = await db.query(`
          INSERT INTO messages (name,email,subject,message,is_read) VALUES (
           ?,?,?,?,?
          )
        `, [name, email, subject, message, is_read]);

    return contact.insertId
  }

  static getContacts = async ({ search = '', status = '', page = 1, limit = 10 }) => {
    const offset = (page - 1) * limit;
    const conditions = [];
    const values = [];
    if (search) {
      conditions.push(`
           (
            name LIKE ?
            OR email LIKE ?
            OR subject LIKE ?
            OR message LIKE ?
           )
         `);

      const keyword = `%${search}%`;
      values.push(keyword, keyword, keyword, keyword);
    }

    if (status) {
      conditions.push('status=?');
      values.push(status);
    }

    const where = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    const [rows] = await db.query(`SELECT * FROM messages ${where} ORDER BY created_at DESC
         LIMIT ? OFFSET ?`, [...values, limit, offset]);

    const [countRows] = await db.query(`SELECT COUNT(*) AS total
         FROM messages ${where}`, values);
    return {
      rows,
      total: countRows[0].total,
      page,
      limit,
      totalPages: Math.ceil(countRows[0].total / limit)
    };
  }

  static getStatus = async () => {
    const [rows] = await db.query(`
        SELECT COUNT(*) AS total,
        SUM(status='new') AS newMessages,
        SUM(is_read=0) AS unreadMessages,
        SUM(status='replied') AS repliedMessages,
        SUM(status='archived') AS archivedMessages
        FROM messages
      `);

    return rows[0];
  }

  static updateStatus = async (id, statusData) => {
    await db.query(`UPDATE messages SET status=?, is_read=1,
         replied_at=CASE WHEN ?='replied' THEN
         CURRENT_TIMESTAMP ELSE replied_at
         END WHERE id=?`, [statusData, statusData, id]);

  }

  static markAsRead = async (id) => {
    const [rows] = await db.query(`
        UPDATE messages SET is_read=1,
        status=CASE WHEN status='new' THEN 'read'
        ELSE status END
        WHERE id=?
      `, [id]);

    return this.getById(id);
  }

  static getById = async (id) => {
    const [rows] = await db.query('SELECT * FROM messages WHERE id=?', [id]);
    return rows[0] || null;
  }

  static deleteMessage = async (id) => {
    const [result] = await db.query(`
         DELETE FROM messages WHERE id=?
      `, [id]);

    return result.affectedRows > 0;
  }
}

module.exports = Contact;
