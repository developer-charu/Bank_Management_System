const express = require("express");
const { getBalance, getTransactionHistory, getAllTransaction, getAllAccount, createUserAccount, getMyAccount, getUserTransactionsStatus, getMyLinkAccount, linkaccount, getAllAccounts } = require("../controllers/accountController");
const { systemAuthentication } = require("../middleware/tokenBlacklist");
const { authorize } = require("../middleware/admin");
const { getAllTransactions } = require("../controllers/adminController");
const router = express.Router();

// Post create account
router.post("/create-account", systemAuthentication, authorize("admin"), createUserAccount)

// Get user account balance
router.get('/balance',systemAuthentication,getBalance)

// Get user account details
router.get('/my-account', systemAuthentication, getMyAccount);

// Get all accounts
router.get("/user/:userId",systemAuthentication,getAllAccount);

// Get transaction history
router.get('/transaction/:accountId',systemAuthentication,getTransactionHistory)

// Get complete transaction status
router.get('/all-transaction/history/:accountId',systemAuthentication,getAllTransaction)

// router.get("/transactions/my-status",systemAuthentication, getUserTransactionsStatus)


module.exports=router