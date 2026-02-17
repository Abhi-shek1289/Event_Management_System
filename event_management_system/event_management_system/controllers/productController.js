const Product = require('../models/Product');

// Create product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, description, image } = req.body;
    const vendorId = req.user.id;

    const product = new Product({
      name,
      price,
      description,
      image,
      vendor: vendorId
    });

    await product.save();

    res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('vendor', 'name category');

    res.status(200).json({
      message: 'Products retrieved successfully',
      products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get products by vendor
exports.getProductsByVendor = async (req, res) => {
  try {
    const vendorId = req.params.vendorId;

    const products = await Product.find({ vendor: vendorId }).populate('vendor', 'name category');

    res.status(200).json({
      message: 'Products retrieved successfully',
      products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('vendor', 'name category');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({
      message: 'Product retrieved successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, description, image, status } = req.body;

    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if user is the vendor
    if (product.vendor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this product' });
    }

    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;
    product.image = image || product.image;
    product.status = status || product.status;

    await product.save();

    res.status(200).json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if user is the vendor
    if (product.vendor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this product' });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: 'Product deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get products by category
exports.getProductsByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const products = await Product.find()
      .populate('vendor', 'name category')
      .then(products => {
        return products.filter(p => p.vendor.category === category);
      });

    res.status(200).json({
      message: 'Products retrieved successfully',
      products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
