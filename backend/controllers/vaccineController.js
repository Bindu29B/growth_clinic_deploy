const getConnection = require('../config/db');

exports.getVaccines = async (req, res) => {
    const { sl_no } = req.params;
    try {
        const conn = await getConnection();
        const [rows] = await conn.execute('SELECT * FROM vaccine_records WHERE sl_no = ?', [sl_no]);
        await conn.end();
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addVaccine = async (req, res) => {
    const { sl_no } = req.params;
    const { vaccine_name, date } = req.body;
    try {
        const conn = await getConnection();
        await conn.execute(
            'INSERT INTO vaccine_records (sl_no, vaccine_name, date) VALUES (?, ?, ?)',
            [sl_no, vaccine_name, date]
        );
        await conn.end();
        res.json({ message: 'Vaccine record added' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
