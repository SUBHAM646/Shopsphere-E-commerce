const express = require('express');
const router = express.Router();
const {
  createOrder,
  verifyPayment,
  getOrders,
  getPaymentStatus,
  confirmDummyPayment,
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

router.post('/create-order', protect, createOrder);
router.post('/verify-payment', protect, verifyPayment);
router.get('/orders', protect, getOrders);
router.get(
  "/status/:txnId",
  getPaymentStatus
);

router.get(
  "/confirm/:txnId",
  confirmDummyPayment
);

module.exports = router;
