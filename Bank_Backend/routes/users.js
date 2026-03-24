var express = require('express');
const { userSignup, userSignin, userSignout, currentUser, userProfile } = require('../controllers/userController');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

// Post user signup
router.post('/signup', userSignup)

// Post user signin
router.post('/signin', userSignin)

// Post user signout
router.post('/signout',userSignout)


module.exports = router;
