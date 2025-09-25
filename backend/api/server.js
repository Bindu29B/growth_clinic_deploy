require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const serverless = require('serverless-http');

const app = express();

// Middleware
app.use(express.json());
app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, "../../uploads");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage for images
const imageStorage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const imageUpload = multer({ storage: imageStorage });

// Static folder for uploaded files
app.use('/uploads', express.static(uploadDir));

// Routes
const authRoutes = require('../routes/authRoutes');
const userRoutes = require('../routes/userRoutes');
const vaccineRoutes = require('../routes/vaccineRoutes');
const bmiRoutes = require('../routes/bmiRoutes');
const historyRoutes = require('../routes/historyRoutes')(imageUpload);

app.use('/api/auth', authRoutes);
app.use('/api/patients', userRoutes);
app.use('/api/vaccine_records', vaccineRoutes);
app.use('/api/bmi', bmiRoutes);
app.use('/api/history_records', historyRoutes);

// Export handler for Vercel
module.exports.handler = serverless(app);
