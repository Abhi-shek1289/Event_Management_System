const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    product: {
      type: mongoose.Schema.ObjectId,
      ref: 'Product'
    },
    quantity: Number,
    price: Number
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  shippingDetails: {
    name: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    pinCode: String
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'UPI', 'Credit Card'],
    required: true
  },
  status: {
    type: String,
    enum: ['Received', 'Ready for Shipping', 'Out For Delivery', 'Delivered'],
    default: 'Received'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Order', orderSchema);
