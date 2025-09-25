const mysql = require('mysql2');
require('dotenv').config();

// Create a pool instead of single connection
const pool = mysql.createPool({
    port: process.env.DB_PORT,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Promisify for async/await
const db = pool.promise();

db.getConnection()
    .then(() => console.log("✅ Connected to MySQL database"))
    .catch(err => {
        console.error("❌ Database connection failed:", err.message);
    });

module.exports = db;
