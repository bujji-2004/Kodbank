const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

console.log('Testing connection with mysql2 driver to TiDB...');

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
    },
    connectTimeout: 20000
});

connection.connect((err) => {
    if (err) {
        console.error('Connection Failed:', err);
        process.exit(1);
    } else {
        console.log('Successfully Connected!');
        connection.end();
        process.exit(0);
    }
});
