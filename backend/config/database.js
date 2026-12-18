
const mysql = require("mysql2");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");

dotenv.config();

const isSSL = process.env.DB_SSL === "true";

const sslConfig = isSSL
  ? {
      ca: fs.readFileSync(
        path.resolve(__dirname, "..", process.env.DB_CA_PATH)
      ),
      minVersion: "TLSv1.2",
      rejectUnauthorized: true,
    }
  : undefined;

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "portfolio_db",

  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,

  ssl: sslConfig,
});

const promisePool = pool.promise();

module.exports = promisePool;
