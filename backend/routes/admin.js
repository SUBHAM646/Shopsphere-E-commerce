const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getAllUsers,
} = require('../controllers/adminController');
const { getAllOrders, updateOrderStatus } = require('../controllers/paymentController');
const { protect, admin } = require('../middleware/auth');

router.get('/dashboard', protect, admin, getDashboard);
router.get('/users', protect, admin, getAllUsers);
router.get('/orders', protect, admin, getAllOrders);
router.put('/orders/:id', protect, admin, updateOrderStatus);

module.exports = router;
