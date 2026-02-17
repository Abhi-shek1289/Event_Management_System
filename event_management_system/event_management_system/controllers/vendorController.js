const Vendor = require('../models/Vendor');
const jwt = require('jsonwebtoken');

// Register Vendor
exports.registerVendor = async (req, res) => {
  try {
    const { name, email, password, category } = req.body;

    // Check if vendor exists
    let vendor = await Vendor.findOne({ email });
    if (vendor) {
      return res.status(400).json({ message: 'Vendor already exists' });
    }

    // Create new vendor
    vendor = new Vendor({
      name,
      email,
      password,
      category
    });

    await vendor.save();

    // Create JWT token
    const token = jwt.sign(
      { id: vendor._id, role: 'Vendor', email: vendor.email },
      process.env.JWT_SECRET || 'your_jwt_secret_key_change_this_in_production',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Vendor registered successfully',
      token,
      vendor: {
        id: vendor._id,
        name: vendor.name,
        email: vendor.email,
        category: vendor.category
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login Vendor
exports.loginVendor = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const vendor = await Vendor.findOne({ email }).select('+password');

    if (!vendor) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordMatch = await vendor.matchPassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: vendor._id, role: 'Vendor', email: vendor.email },
      process.env.JWT_SECRET || 'your_jwt_secret_key_change_this_in_production',
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      vendor: {
        id: vendor._id,
        name: vendor.name,
        email: vendor.email,
        category: vendor.category
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all vendors (Admin only)
exports.getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find().select('-password');
    res.status(200).json({
      message: 'Vendors retrieved successfully',
      vendors
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get vendor by ID
exports.getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id).select('-password');

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    res.status(200).json({
      message: 'Vendor retrieved successfully',
      vendor
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update vendor
exports.updateVendor = async (req, res) => {
  try {
    const { name, email, address, phone, status, category } = req.body;

    let vendor = await Vendor.findById(req.params.id);

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    vendor.name = name || vendor.name;
    vendor.email = email || vendor.email;
    vendor.address = address || vendor.address;
    vendor.phone = phone || vendor.phone;
    vendor.status = status || vendor.status;
    vendor.category = category || vendor.category;

    await vendor.save();

    res.status(200).json({
      message: 'Vendor updated successfully',
      vendor
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete vendor
exports.deleteVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    res.status(200).json({
      message: 'Vendor deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add/Update Membership
exports.updateMembership = async (req, res) => {
  try {
    const { membershipNumber, duration } = req.body;

    let vendor = await Vendor.findById(req.params.id);

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    const startDate = new Date();
    const endDate = new Date();

    if (duration === '6 months') {
      endDate.setMonth(endDate.getMonth() + 6);
    } else if (duration === '1 year') {
      endDate.setFullYear(endDate.getFullYear() + 1);
    } else if (duration === '2 years') {
      endDate.setFullYear(endDate.getFullYear() + 2);
    }

    vendor.membership = {
      membershipNumber,
      duration,
      startDate,
      endDate
    };

    await vendor.save();

    res.status(200).json({
      message: 'Membership updated successfully',
      vendor
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
