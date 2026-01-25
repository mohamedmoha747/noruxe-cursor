const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const Table = require('../models/Table');
const auth = require('../middleware/auth');

// Get all tables (admin only)
router.get('/', auth, async (req, res) => {
  try {
    const tables = await Table.find().sort({ tableNumber: 1 });
    res.json(tables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single table (admin only)
router.get('/:id', auth, async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    res.json(table);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new table (admin only)
router.post('/', auth, async (req, res) => {
  try {
    const { tableNumber } = req.body;

    if (!tableNumber || tableNumber < 1) {
      return res.status(400).json({ message: 'Valid table number is required' });
    }

    // Check if table number already exists
    const existingTable = await Table.findOne({ tableNumber });
    if (existingTable) {
      return res.status(400).json({ message: 'Table number already exists' });
    }

    // Generate QR code URL
    // const baseUrl = process.env.CLIENT_URL || 'http://localhost:3000';
    // const menuUrl = `${baseUrl}/menu?table=${tableNumber}`;
 const baseUrl = window.location.origin;
const menuUrl = `${baseUrl}/menu?table=${tableNumber}`;


    // Generate QR code as data URL
    const qrCodeDataUrl = await QRCode.toDataURL(menuUrl);

    const table = new Table({
      tableNumber,
      qrCode: qrCodeDataUrl,
      isActive: true
    });

    await table.save();
    res.status(201).json(table);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update table (admin only)
router.put('/:id', auth, async (req, res) => {
  try {
    const { tableNumber, isActive } = req.body;
    const table = await Table.findById(req.params.id);

    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }

    // If table number is being changed, check for duplicates
    if (tableNumber && tableNumber !== table.tableNumber) {
      const existingTable = await Table.findOne({ tableNumber });
      if (existingTable) {
        return res.status(400).json({ message: 'Table number already exists' });
      }

      // Regenerate QR code with new table number
      const baseUrl = window.location.origin;
const menuUrl = `${baseUrl}/menu?table=${tableNumber}`;
const qrCodeDataUrl = await QRCode.toDataURL(menuUrl);

      table.tableNumber = tableNumber;
      table.qrCode = qrCodeDataUrl;
    }

    if (isActive !== undefined) {
      table.isActive = isActive;
    }

    await table.save();
    res.json(table);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Regenerate QR code for a table (admin only)
router.post('/:id/regenerate-qr', auth, async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }

    // const baseUrl = process.env.CLIENT_URL || 'http://localhost:3000';
    // const menuUrl = `${baseUrl}/menu?table=${table.tableNumber}`;
    // const qrCodeDataUrl = await QRCode.toDataURL(menuUrl);
const baseUrl = window.location.origin;
const menuUrl = `${baseUrl}/menu?table=${table.tableNumber}`;
const qrCodeDataUrl = await QRCode.toDataURL(menuUrl);

    table.qrCode = qrCodeDataUrl;
    await table.save();

    res.json(table);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete table (admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }

    await Table.findByIdAndDelete(req.params.id);
    res.json({ message: 'Table deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
