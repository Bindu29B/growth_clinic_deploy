const express = require('express');
const historyController = require('../controllers/historyController');

module.exports = (imageUpload) => {
    const router = express.Router();

    router.get('/:sl_no', historyController.getHistory);
    router.post('/:sl_no', imageUpload.single('image'), historyController.uploadHistory);

    return router;
};
