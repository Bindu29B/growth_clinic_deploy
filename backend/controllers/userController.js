const getConnection = require('../config/db');
const xlsx = require('xlsx');

exports.getUsers = async (req, res) => {
    try {
        const conn = await getConnection();
        const [rows] = await conn.execute('SELECT * FROM users');
        await conn.end();
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addUser = async (req, res) => {
    const { name, email, phone } = req.body; // adapt fields
    try {
        const conn = await getConnection();
        await conn.execute(
            'INSERT INTO users (name, email, phone) VALUES (?, ?, ?)',
            [name, email, phone]
        );
        await conn.end();
        res.json({ message: 'User added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// Excel import
exports.importExcel = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

        const workbook = xlsx.readFile(req.file.path);
        const sheetName = workbook.SheetNames[0];
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

        const conn = await getConnection();
        for (let row of data) {
            await conn.execute(
                'INSERT INTO users (name, email, phone) VALUES (?, ?, ?)',
                [row.name, row.email, row.phone]
            );
        }
        await conn.end();
        res.json({ message: 'Excel data imported successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
