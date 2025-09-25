const getConnection = require('../config/db');
const fs = require('fs');
const path = require('path');

module.exports = (imageUpload) => {
  const uploadDir = path.join(__dirname, '../../uploads');

  return {
    getHistory: async (req, res) => {
      const { sl_no } = req.params;
      try {
        const conn = await getConnection();
        const [rows] = await conn.execute('SELECT * FROM history_records WHERE sl_no = ?', [sl_no]);
        await conn.end();
        res.json(rows);
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
      }
    },

    uploadHistory: [
      imageUpload.single('image'),
      async (req, res) => {
        const { sl_no, description } = req.body;
        if (!req.file) return res.status(400).json({ message: 'No image uploaded' });

        try {
          const filename = req.file.filename;
          const conn = await getConnection();
          await conn.execute(
            'INSERT INTO history_records (sl_no, description, image_path) VALUES (?, ?, ?)',
            [sl_no, description, filename]
          );
          await conn.end();
          res.json({ message: 'History uploaded successfully' });
        } catch (err) {
          console.error(err);
          res.status(500).json({ message: 'Server error' });
        }
      }
    ]
  };
};
