const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  menuItemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  }
});

const orderSchema = new mongoose.Schema({
  orderType: {
    type: String,
    required: true,
    enum: ['DINE_IN', 'DELIVERY']
  },
  tableNumber: {
    type: Number,
    required: function() {
      return this.orderType === 'DINE_IN';
    }
  },
  customerName: {
    type: String,
    required: function() {
      return this.orderType === 'DELIVERY';
    }
  },
  customerMobile: {
    type: String,
    required: function() {
      return this.orderType === 'DELIVERY';
    }
  },
  deliveryAddress: {
    fullAddress: String,
    landmark: String,
    pincode: String
  },
  items: [orderItemSchema],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['PENDING', 'PREPARING', 'READY', 'DELIVERED'],
    default: 'PENDING'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

orderSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Order', orderSchema);
