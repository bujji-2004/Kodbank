const db = require('./db');

async function initDB() {
    try {
        const connection = await db.getConnection();
        console.log('Connected to database.');

        // Create KodUser table - Fixed: removed check constraint for MySQL compatibility if version issues, but ENUM is standard.
        // Added IF NOT EXISTS to avoid errors on rerun.
        await connection.query(`
      CREATE TABLE IF NOT EXISTS KodUser (
        uid INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        role ENUM('customer', 'manager', 'admin') DEFAULT 'customer',
        balance DECIMAL(15, 2) DEFAULT 100000.00
      )
    `);
        console.log('KodUser table ensured.');

        // Create UserToken table
        await connection.query(`
      CREATE TABLE IF NOT EXISTS UserToken (
        tid INT AUTO_INCREMENT PRIMARY KEY,
        token TEXT NOT NULL,
        uid INT NOT NULL,
        expiry TIMESTAMP NOT NULL,
        FOREIGN KEY (uid) REFERENCES KodUser(uid) ON DELETE CASCADE
      )
    `);
        console.log('UserToken table ensured.');

        connection.release();
        process.exit(0);
    } catch (err) {
        console.error('Error initializing database:', err);
        process.exit(1);
    }
}

initDB();
