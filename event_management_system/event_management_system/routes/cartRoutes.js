const express = require('express');
const router = express.Router();
const {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
  clearCart
} = require('../controllers/cartController');
const { auth } = require('../middleware/auth');

// Protected routes
router.post('/add', auth, addToCart);
router.get('/', auth, getCart);
router.put('/update', auth, updateCartItem);
router.delete('/remove', auth, removeFromCart);
router.delete('/', auth, clearCart);

module.exports = router;
