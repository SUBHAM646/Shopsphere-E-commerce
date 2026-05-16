const express = require('express');
const router = express.Router();
const {
  addToCart,
  removeFromCart,
  updateCartQuantity,
  getCart,
  addToWishlist,
  removeFromWishlist,
  getWishlist,
} = require('../controllers/cartController');
const { protect } = require('../middleware/auth');

router.get('/cart', protect, getCart);
router.post('/cart/add', protect, addToCart);
router.delete('/cart/remove', protect, removeFromCart);
router.put('/cart/quantity', protect, updateCartQuantity);

router.get('/wishlist', protect, getWishlist);
router.post('/wishlist/add', protect, addToWishlist);
router.delete('/wishlist/remove', protect, removeFromWishlist);

module.exports = router;
