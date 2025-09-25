const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const multer = require('multer');

const excelUpload = multer({ dest: 'uploads/' });

// PROTECTED ROUTES (require login)
router.post('/', authMiddleware, userController.addUser);
router.put('/:sl_no', authMiddleware, userController.editUser);
router.post('/get', authMiddleware, userController.getUsers);
router.post('/importExcel', authMiddleware, excelUpload.single('file'), userController.importExcel);

module.exports = router;
