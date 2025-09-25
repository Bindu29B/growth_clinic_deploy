const bcrypt = require('bcryptjs');
const getConnection = require('../config/db');

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const conn = await getConnection();
    const [results] = await conn.execute('SELECT * FROM admin WHERE email = ?', [email]);
    await conn.end();

    if (results.length === 0) return res.status(401).json({ message: 'Invalid email' });

    const admin = results[0];
    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(401).json({ message: 'Invalid password' });

    // For simplicity, using a simple session object (replace with JWT if needed)
    const session = { adminId: admin.id };
    res.json({ message: 'Login successful', data: session });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.logout = async (req, res) => {
  // In serverless, sessions are usually JWT-based; just return success
  res.json({ message: 'Logout successful' });
};
