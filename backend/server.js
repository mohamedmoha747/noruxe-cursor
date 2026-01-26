const dotenv = require('dotenv');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const AdminUser = require('./models/AdminUser');

dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket.io CORS configuration
// Backend runs on port 5000, Frontend runs on port 3000
// CORS origin should allow connections FROM frontend (port 3000) TO backend (port 5000)
// const io = socketIo(server, {
//   cors: {
//     origin: process.env.CLIENT_URL,
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true
//   },
//   transports: ['websocket', 'polling']
// });
const io = socketIo(server, {
  cors: {
    origin: [
      'http://localhost:3000',
      'http://localhost:5000',
      process.env.CLIENT_URL,
      'https://noruxe-cursor-9.onrender.com',
      'https://noruxe-cursor.onrender.com',
<<<<<<< HEAD
      'https://moha-iaiv.onrender.com',
=======
>>>>>>> aab4d725afcd167e79535d9c7a7242bd07ea4769
    ].filter(Boolean),
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  },
  transports: ['websocket', 'polling']
});

// Middleware
// Configure CORS to allow frontend access
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:5000',
    process.env.CLIENT_URL,
    'https://noruxe-cursor-9.onrender.com',
    'https://noruxe-cursor.onrender.com',
  ].filter(Boolean),
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection


mongoose.connect(process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/norukkus', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('MongoDB Connected');
  
  // Create default admin if no admin exists
  await createDefaultAdmin();
})
.catch(err => console.error('MongoDB Connection Error:', err));

// Function to create default admin account
async function createDefaultAdmin() {
  try {
    const adminCount = await AdminUser.countDocuments();
    
    if (adminCount === 0) {
      // Default admin credentials
      const defaultAdmin = {
        username: process.env.DEFAULT_ADMIN_USERNAME || 'admin',
        email: process.env.DEFAULT_ADMIN_EMAIL || 'admin@norukks.com',
        password: process.env.DEFAULT_ADMIN_PASSWORD || 'admin123'
      };

      const admin = new AdminUser(defaultAdmin);
      await admin.save();
      
      console.log('\n========================================');
      console.log('✅ Default Admin Account Created!');
      console.log('========================================');
      console.log('Email:', defaultAdmin.email);
      console.log('Password:', defaultAdmin.password);
      console.log('========================================');
      console.log('⚠️  Please change the password after first login!');
      console.log('========================================\n');
    } else {
      console.log(`Admin account(s) already exist (${adminCount} admin(s) found)`);
    }
  } catch (error) {
    console.error('Error creating default admin:', error.message);
  }
}

// Socket.io for real-time updates
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Make io accessible to routes
app.set('io', io);

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/menu', require('./routes/menu'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/tables', require('./routes/tables'));
app.use('/api/banner', require('./routes/banner'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Norukks API is running' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
