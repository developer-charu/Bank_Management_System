const express = require('express');
const { transferMoney } = require('../controllers/transferController');
const { systemAuthentication } = require('../middleware/tokenBlacklist');
const router = express.Router();

// Post transfer
router.post('/transfer',systemAuthentication,transferMoney)


module.exports=router
