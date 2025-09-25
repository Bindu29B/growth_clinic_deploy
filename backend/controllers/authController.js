const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.SECRET_KEY || 'fallback_secret';

// LOGIN
exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    db.query('SELECT * FROM admin WHERE email = ?', [email], async (err, results) => {
        if (err) return res.status(500).json({ message: 'Server error' });

        if (results.length === 0) {
            return res.status(401).json({ message: 'Invalid email' });
        }

        const admin = results[0];

        try {
            const match = await bcrypt.compare(password, admin.password);

            if (!match) {
                return res.status(401).json({ message: 'Invalid password' });
            }

            // Generate JWT token
            const token = jwt.sign(
                { id: admin.id, email: admin.email },
                SECRET_KEY,
                { expiresIn: '1h' }
            );

            res.json({
                message: 'Login successful',
                token
            });
        } catch (err) {
            console.error("Password check error:", err);
            res.status(500).json({ message: 'Error verifying credentials' });
        }
    });
};

// LOGOUT (for JWT, logout is client-side: just delete token)
exports.logout = (req, res) => {
    res.json({ message: 'Logout successful (token invalidation handled client-side)' });
};
