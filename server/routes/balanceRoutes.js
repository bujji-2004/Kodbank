const express = require('express');
const router = express.Router();
const balanceController = require('../controllers/balanceController');
const verifyToken = require('../middleware/authMiddleware');

router.get('/getbalance', verifyToken, balanceController.getBalance);

module.exports = router;
