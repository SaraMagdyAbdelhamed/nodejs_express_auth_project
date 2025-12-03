const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { identification } = require('../middlewares/identification');


// Debug route to test JWT
router.get('/debug-token', (req, res) => {
  const token = req.cookies['Authorization'] || req.headers.authorization;
  res.json({
    cookie: req.cookies['Authorization'],
    header: req.headers.authorization,
    token: token,
    jwtSecret: process.env.JWT_SECRET ? 'SET' : 'NOT SET'
  });
});

// Register Route
router.post('/register', authController.register);


// Login Route
router.post('/login', authController.login);


// Signout Route
router.post('/signout',identification, authController.signout);

// Verify Email Route
router.patch('/send-verification-code', identification , authController.sendVerificationCode);   

//verify Email Route
router.patch('/verify-email', identification , authController.verifyEmail);

// Change Password Route
router.patch('/change-password', identification , authController.changePassword);

//sendForgotPasswordCode
router.patch('/send-forgot-password-code', identification , authController.sendForgotPasswordCode);

//verifyForgotPasswordCode
router.patch('/verify-forgot-password-code', identification , authController.verifyForgetPasswordCode);

module.exports = router;