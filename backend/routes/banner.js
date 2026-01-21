const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const auth = require('../middleware/auth');

// Configure multer for banner image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads/banner');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, 'banner-' + Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Upload banner image (admin only)
router.post('/', auth, upload.single('banner'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const bannerUrl = `/uploads/banner/${req.file.filename}`;
    res.json({ bannerUrl });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current banner (public)
router.get('/', (req, res) => {
  try {
    const bannerDir = path.join(__dirname, '../uploads/banner');
    const files = fs.readdirSync(bannerDir).filter(file => file.startsWith('banner-'));
    
    if (files.length === 0) {
      return res.json({ bannerUrl: null });
    }

    // Get the most recent banner
    const latestBanner = files.sort().reverse()[0];
    res.json({ bannerUrl: `/uploads/banner/${latestBanner}` });
  } catch (error) {
    res.json({ bannerUrl: null });
  }
});

// Delete banner (admin only)
router.delete('/', auth, async (req, res) => {
  try {
    const bannerDir = path.join(__dirname, '../uploads/banner');
    const files = fs.readdirSync(bannerDir).filter(file => file.startsWith('banner-'));
    
    files.forEach(file => {
      const filePath = path.join(bannerDir, file);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    res.json({ message: 'Banner deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
