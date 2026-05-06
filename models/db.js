// models/db.js
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    port: 8889,        // สำคัญ: MAMP ปกติใช้ Port 8889 สำหรับ MySQL
    user: 'root',      // MAMP ปกติ Username คือ root
    password: 'root',  // MAMP ปกติ Password คือ root
    database: 'supermarket_db' 
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL via MAMP!');
});

module.exports = connection;