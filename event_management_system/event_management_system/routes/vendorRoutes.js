const express = require('express');
const router = express.Router();
const {
  registerVendor,
  loginVendor,
  getAllVendors,
  getVendorById,
  updateVendor,
  deleteVendor,
  updateMembership
} = require('../controllers/vendorController');
const { auth, authorize } = require('../middleware/auth');

// Public routes
router.post('/register', registerVendor);
router.post('/login', loginVendor);

// Protected routes
router.get('/', auth, authorize('Admin'), getAllVendors);
router.get('/:id', auth, getVendorById);
router.put('/:id', auth, updateVendor);
router.delete('/:id', auth, authorize('Admin'), deleteVendor);
router.put('/:id/membership', auth, updateMembership);

module.exports = router;
