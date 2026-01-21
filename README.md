# Norukks Restaurant - MERN Stack Application

A complete restaurant management system built with MongoDB, Express, React, and Node.js. The system supports dine-in orders via QR code scanning and home delivery orders, with a comprehensive admin dashboard for managing orders, menu, and tables.

## Features

### Customer Features
- **Menu Browsing**: View restaurant menu with categories
- **Cart Management**: Add items to cart and manage quantities
- **Dine-In Orders**: Scan QR code from table to access menu with table number
- **Home Delivery**: Order food with full address collection
- **Order Confirmation**: View order details after placement

### Admin Features
- **Secure Login**: Admin authentication system
- **Order Management**: View and update order status in real-time
- **Menu Management**: Add, edit, delete menu items with image uploads
- **Table Management**: Create tables and generate QR codes
- **Real-time Updates**: Socket.io integration for live order updates
- **Daily Sales Summary**: View today's revenue and statistics

## Tech Stack

- **Frontend**: React 18, React Router, Axios, Socket.io-client
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Real-time**: Socket.io
- **File Upload**: Multer
- **QR Code**: QRCode library
- **Authentication**: JWT (JSON Web Tokens)

## Project Structure

```
norukkus-restaurant/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── uploads/         # Uploaded images
│   └── server.js        # Express server
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── utils/       # Utility functions
│   │   └── App.js       # Main app component
│   └── package.json
└── package.json         # Root package.json
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd norukkus-cursor
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Backend Setup**
   ```bash
   cd backend
   cp .env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```
   MONGODB_URI=mongodb://localhost:27017/norukkus
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   CLIENT_URL=http://localhost:3000
   ```

4. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas connection string in `.env`

5. **Run the application**
   ```bash
   # From root directory
   npm run dev
   ```
   
   This will start both backend (port 5000) and frontend (port 3000)

## Usage

### Initial Admin Setup

1. Register the first admin account by making a POST request to `/api/auth/register`:
   ```bash
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{
       "username": "admin",
       "email": "admin@norukks.com",
       "password": "admin123"
     }'
   ```

   Or use Postman/Thunder Client to register.

2. Login at `/admin/login` with your credentials

### Customer Flow

1. **Dine-In Orders**:
   - Admin creates tables and generates QR codes
   - Customer scans QR code from table
   - QR code opens menu with table number parameter
   - Customer adds items to cart and places order
   - Order is automatically associated with table number

2. **Home Delivery Orders**:
   - Customer visits `/menu` (without table parameter)
   - Adds items to cart
   - Fills delivery details on checkout page
   - Places order

### Admin Flow

1. **Login**: Access admin dashboard at `/admin/login`
2. **Dashboard**: View statistics and overview
3. **Orders**: Manage orders, update status
4. **Menu**: Add/edit/delete menu items with images
5. **Tables**: Create tables and generate QR codes

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register admin
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin (protected)

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:id` - Get single menu item
- `POST /api/menu` - Create menu item (admin)
- `PUT /api/menu/:id` - Update menu item (admin)
- `DELETE /api/menu/:id` - Delete menu item (admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/:id` - Get single order (admin)
- `PUT /api/orders/:id/status` - Update order status (admin)
- `GET /api/orders/public/:id` - Get order by ID (public)
- `GET /api/orders/stats/daily` - Get daily sales (admin)

### Tables
- `GET /api/tables` - Get all tables (admin)
- `POST /api/tables` - Create table (admin)
- `PUT /api/tables/:id` - Update table (admin)
- `DELETE /api/tables/:id` - Delete table (admin)
- `POST /api/tables/:id/regenerate-qr` - Regenerate QR code (admin)

## Database Collections

- **AdminUsers**: Admin account information
- **MenuItems**: Restaurant menu items
- **Orders**: Customer orders
- **Tables**: Table information with QR codes

## Real-time Features

The application uses Socket.io for real-time updates:
- New orders appear instantly in admin dashboard
- Order status updates are reflected immediately
- No page refresh needed

## Image Uploads

- Menu item images are stored in `backend/uploads/menu/`
- Images are served statically at `/uploads/menu/`
- Supported formats: JPEG, JPG, PNG, GIF, WEBP
- Max file size: 5MB

## Environment Variables

Create a `.env` file in the `backend` directory:

```
MONGODB_URI=mongodb://localhost:27017/norukkus
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
CLIENT_URL=http://localhost:3000
```

## Production Deployment

1. Set environment variables in production
2. Use a secure JWT secret
3. Configure MongoDB Atlas or production MongoDB
4. Update `CLIENT_URL` to production frontend URL
5. Build frontend: `cd frontend && npm run build`
6. Serve frontend build with Express or use a separate hosting service

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please create an issue in the repository.
