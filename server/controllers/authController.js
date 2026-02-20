const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { uid, username, email, password, phone } = req.body;

        if (!uid || !username || !email || !password || !phone) {
            return res.status(400).json({ message: 'All fields including uid are required' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const initialBalance = 100000.00;
        const defaultRole = 'customer';

        // Check if user exists
        const [existingUsers] = await db.query('SELECT * FROM KodUser WHERE email = ? OR username = ?', [email, username]);
        if (existingUsers.length > 0) {
            return res.status(409).json({ message: 'User already exists' });
        }

        // Insert user with specific UID
        const [result] = await db.query(
            'INSERT INTO KodUser (uid, username, email, password, phone, role, balance) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [uid, username, email, hashedPassword, phone, defaultRole, initialBalance]
        );

        res.status(201).json({ message: 'User registered successfully', uid: uid });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error during registration' });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        const [users] = await db.query('SELECT * FROM KodUser WHERE username = ?', [username]);
        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT
        const token = jwt.sign(
            { uid: user.uid, username: user.username, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '30d' }
        );

        // Store token in UserToken table
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30);

        await db.query(
            'INSERT INTO UserToken (token, uid, expiry) VALUES (?, ?, ?)',
            [token, user.uid, expiryDate]
        );

        // Set cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
        });

        res.status(200).json({ message: 'Login successful', role: user.role });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
};
