const mysql = require('mysql2/promise');
require('dotenv').config();

async function getConnection() {
    const conn = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });
    return conn;
}

module.exports = getConnection;
