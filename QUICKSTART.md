# Quick Start Guide - Norukks Restaurant

## Prerequisites
- Node.js (v14+)
- MongoDB installed and running (or MongoDB Atlas account)

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Configure Backend
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```
MONGODB_URI=mongodb://localhost:27017/norukkus
JWT_SECRET=change_this_to_a_random_secret_key
PORT=5000
CLIENT_URL=http://localhost:3000
```

### 3. Start MongoDB
- **Windows**: Start MongoDB service or run `mongod`
- **Mac/Linux**: `sudo systemctl start mongod` or `mongod`
- **Or use MongoDB Atlas**: Update MONGODB_URI in .env

### 4. Start the Application
From the root directory:
```bash
npm run dev
```

This starts:
- Backend server on http://localhost:5000
- Frontend on http://localhost:3000

### 5. Create Admin Account

**Option 1: Using curl**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@norukks.com","password":"admin123"}'
```

**Option 2: Using Postman/Thunder Client**
- POST to `http://localhost:5000/api/auth/register`
- Body (JSON):
```json
{
  "username": "admin",
  "email": "admin@norukks.com",
  "password": "admin123"
}
```

### 6. Access the Application

- **Customer Menu**: http://localhost:3000/menu
- **Admin Login**: http://localhost:3000/admin/login
  - Email: admin@norukks.com
  - Password: admin123

### 7. Initial Setup in Admin Dashboard

1. **Add Menu Items**
   - Go to Menu section
   - Click "Add Menu Item"
   - Fill in details and upload image
   - Save

2. **Create Tables**
   - Go to Tables section
   - Click "Add Table"
   - Enter table number (e.g., 1, 2, 3...)
   - QR code will be generated automatically
   - Download QR codes and print them for tables

3. **Upload Banner** (Optional)
   - Go to Banner section
   - Upload a banner image
   - It will appear on the customer menu page

## Testing the Flow

### Dine-In Order Flow:
1. Scan QR code (or visit `/menu?table=1`)
2. Add items to cart
3. Go to checkout
4. Place order (table number is auto-filled)
5. View order confirmation

### Delivery Order Flow:
1. Visit `/menu` (without table parameter)
2. Add items to cart
3. Go to checkout
4. Fill delivery details
5. Place order
6. View order confirmation

### Admin Order Management:
1. Login to admin dashboard
2. Go to Orders section
3. View all orders
4. Update order status (Pending → Preparing → Ready → Delivered)
5. Orders update in real-time

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- For MongoDB Atlas, use connection string format:
  `mongodb+srv://username:password@cluster.mongodb.net/norukkus`

### Port Already in Use
- Change PORT in backend/.env
- Update CLIENT_URL if frontend port changes

### Images Not Loading
- Ensure backend/uploads directories exist
- Check file permissions
- Verify image paths in API responses

### CORS Errors
- Ensure CLIENT_URL in .env matches frontend URL
- Check backend server is running

## Next Steps

- Customize menu items and categories
- Create table QR codes
- Upload restaurant banner
- Test order flow end-to-end
- Configure for production deployment
