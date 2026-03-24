var express = require('express');
const { linkAccount, getLinkedAccounts } = require('../controllers/linkedController');
const { systemAuthentication } = require('../middleware/tokenBlacklist');
var router = express.Router()

router.post("/link-account", systemAuthentication,linkAccount);
router.get("/show/link-account",systemAuthentication,getLinkedAccounts );

module.exports=router