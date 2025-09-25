const getConnection = require('../config/db');

exports.getBMI = async (req, res) => {
  const { sl_no } = req.params;
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute('SELECT * FROM bmi_records WHERE sl_no = ?', [sl_no]);
    await conn.end();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.addBMI = async (req, res) => {
  const { sl_no } = req.params;
  const { height, weight, date } = req.body;
  try {
    const conn = await getConnection();
    await conn.execute(
      'INSERT INTO bmi_records (sl_no, height, weight, date) VALUES (?, ?, ?, ?)',
      [sl_no, height, weight, date]
    );
    await conn.end();
    res.json({ message: 'BMI record added' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
