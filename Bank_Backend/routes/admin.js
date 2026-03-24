const express = require('express');
const { authorize } = require('../middleware/admin');
const { getAllUsers, toggleUserStatus, adminAccount, updateAccountStatus, getAllAccounts } = require('../controllers/adminController');
const { systemAuthentication } = require('../middleware/tokenBlacklist');
const { getAllTransaction, getMyAccount, getAllTransactionStatus } = require('../controllers/accountController');
const router = express.Router();

// Post account
router.get('/my-account',systemAuthentication,authorize("admin"),adminAccount)

// Get all users by admin
router.get("/all-users",systemAuthentication,authorize("admin"),getAllUsers);

// Post user account status change
router.post('/user/status/:userId',systemAuthentication,authorize("admin"),toggleUserStatus)

// Get user all transactions
router.get('/transaction/:accountId',systemAuthentication,authorize("admin"),getAllTransactionStatus)

// Post account status change
router.post('/accounts/status/:accountId',systemAuthentication,authorize("admin"),updateAccountStatus)

// Get all user all account
router.get('/all-account',systemAuthentication,authorize("admin"),getAllAccounts)

module.exports = router;