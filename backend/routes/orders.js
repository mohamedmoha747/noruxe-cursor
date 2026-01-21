const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const auth = require('../middleware/auth');

// Create new order (public - for customers)
router.post('/', async (req, res) => {
  try {
    const { orderType, tableNumber, customerName, customerMobile, deliveryAddress, items } = req.body;

    // Validate order type
    if (!['DINE_IN', 'DELIVERY'].includes(orderType)) {
      return res.status(400).json({ message: 'Invalid order type' });
    }

    // Validate required fields based on order type
    if (orderType === 'DINE_IN' && !tableNumber) {
      return res.status(400).json({ message: 'Table number is required for dine-in orders' });
    }

    if (orderType === 'DELIVERY') {
      if (!customerName || !customerMobile || !deliveryAddress) {
        return res.status(400).json({ message: 'Customer details are required for delivery orders' });
      }
    }

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item' });
    }

    // Calculate total and validate items
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem) {
        return res.status(400).json({ message: `Menu item ${item.menuItemId} not found` });
      }
      if (!menuItem.isAvailable) {
        return res.status(400).json({ message: `Menu item ${menuItem.name} is not available` });
      }

      const itemTotal = menuItem.price * item.quantity;
      totalAmount += itemTotal;

      orderItems.push({
        menuItemId: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: item.quantity
      });
    }

    // Create order
    const orderData = {
      orderType,
      items: orderItems,
      totalAmount,
      status: 'PENDING'
    };

    if (orderType === 'DINE_IN') {
      orderData.tableNumber = tableNumber;
    } else {
      orderData.customerName = customerName;
      orderData.customerMobile = customerMobile;
      orderData.deliveryAddress = deliveryAddress;
    }

    const order = new Order(orderData);
    await order.save();

    // Emit real-time update
    const io = req.app.get('io');
    if (io) {
      io.emit('newOrder', order);
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all orders (admin only)
router.get('/', auth, async (req, res) => {
  try {
    const { orderType, status } = req.query;
    const query = {};

    if (orderType) {
      query.orderType = orderType;
    }
    if (status) {
      query.status = status;
    }

    const orders = await Order.find(query)
      .populate('items.menuItemId', 'name image')
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single order (admin only)
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.menuItemId', 'name image');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status (admin only)
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['PENDING', 'PREPARING', 'READY', 'DELIVERED'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    await order.save();

    // Emit real-time update
    const io = req.app.get('io');
    if (io) {
      io.emit('orderUpdated', order);
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get order by ID (public - for order confirmation)
router.get('/public/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.menuItemId', 'name image');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get daily sales summary (admin only)
router.get('/stats/daily', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const orders = await Order.find({
      createdAt: { $gte: today, $lt: tomorrow }
    });

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const dineInOrders = orders.filter(o => o.orderType === 'DINE_IN').length;
    const deliveryOrders = orders.filter(o => o.orderType === 'DELIVERY').length;

    res.json({
      date: today.toISOString().split('T')[0],
      totalOrders,
      totalRevenue,
      dineInOrders,
      deliveryOrders
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
