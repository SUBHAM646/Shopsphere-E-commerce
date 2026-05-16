const express = require('express');
const router = express.Router();
const {
  signup,
  login,
  verifyOtp,
  forgotPassword,
  verifyResetOtp,
  resetPassword,
  getMe,
  updateAddress,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/signup', signup);
router.post('/login', login);
router.post('/verify-otp', verifyOtp);
router.post('/forgot-password', forgotPassword);
router.post('/verify-reset-otp', verifyResetOtp);
router.post('/reset-password', resetPassword);
router.get('/me', protect, getMe);
router.put('/address', protect, updateAddress);

module.exports = router;
