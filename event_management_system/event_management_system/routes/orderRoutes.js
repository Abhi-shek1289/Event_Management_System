const express = require('express');
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder
} = require('../controllers/orderController');
const { auth, authorize } = require('../middleware/auth');

// Protected routes
router.post('/', auth, createOrder);
router.get('/', auth, authorize('Admin'), getAllOrders);
router.get('/user/orders', auth, getUserOrders);
router.get('/:id', auth, getOrderById);
router.put('/:id', auth, authorize('Admin'), updateOrderStatus);
router.delete('/:id', auth, authorize('Admin'), deleteOrder);

module.exports = router;
