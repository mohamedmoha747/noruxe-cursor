# Environment Variables Setup

## .env File Created ✅

The `.env` file has been created in the `backend` folder with default values.

## Environment Variables

### Required Variables

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/norukkus` |
| `JWT_SECRET` | Secret key for JWT tokens | `your_super_secret_jwt_key_change_this_in_production` |
| `PORT` | Backend server port | `5000` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:3000` |

### Optional Variables (Default Admin)

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `DEFAULT_ADMIN_USERNAME` | Default admin username | `admin` |
| `DEFAULT_ADMIN_EMAIL` | Default admin email | `admin@norukks.com` |
| `DEFAULT_ADMIN_PASSWORD` | Default admin password | `admin123` |

---

## Setup Instructions

### 1. Local MongoDB Setup

If using local MongoDB, the default `.env` file is ready to use:

```env
MONGODB_URI=mongodb://localhost:27017/norukkus
```

**Make sure MongoDB is running:**
- Windows: Start MongoDB service
- Mac/Linux: `sudo systemctl start mongod` or `mongod`

### 2. MongoDB Atlas Setup (Cloud)

If using MongoDB Atlas:

1. Get your connection string from MongoDB Atlas
2. Update `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/norukkus
```

### 3. Production Setup

**IMPORTANT:** For production, change these values:

```env
# Generate a secure JWT secret
JWT_SECRET=your_very_secure_random_string_here

# Update frontend URL
CLIENT_URL=https://yourdomain.com

# Use strong default admin password
DEFAULT_ADMIN_PASSWORD=YourStrongPassword123!
```

**Generate secure JWT secret:**
```bash
# On Mac/Linux
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

---

## File Location

The `.env` file is located at:
```
backend/.env
```

**Note:** The `.env` file is in `.gitignore` and won't be committed to git for security.

---

## Verify Setup

After creating `.env`, start your server:

```bash
npm run dev
```

You should see:
```
MongoDB Connected
✅ Default Admin Account Created!
Server running on port 5000
```

---

## Troubleshooting

### MongoDB Connection Error

**Error:** `MongoDB Connection Error`

**Solutions:**
1. Check if MongoDB is running
2. Verify `MONGODB_URI` in `.env` is correct
3. For MongoDB Atlas, check your IP whitelist
4. Verify username/password in connection string

### Port Already in Use

**Error:** `Port 5000 already in use`

**Solution:**
Change `PORT` in `.env`:
```env
PORT=5001
```

### CORS Errors

**Error:** CORS policy errors in browser

**Solution:**
Verify `CLIENT_URL` matches your frontend URL:
```env
CLIENT_URL=http://localhost:3000
```

---

## Security Best Practices

1. ✅ Never commit `.env` to git (already in `.gitignore`)
2. ✅ Use strong JWT_SECRET in production
3. ✅ Change default admin password after first login
4. ✅ Use environment variables, never hardcode secrets
5. ✅ Use HTTPS in production
6. ✅ Restrict MongoDB access by IP in production

---

## Example .env for Production

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/norukkus
JWT_SECRET=super_secure_random_string_123456789
PORT=5000
CLIENT_URL=https://yourdomain.com
DEFAULT_ADMIN_USERNAME=admin
DEFAULT_ADMIN_EMAIL=admin@yourdomain.com
DEFAULT_ADMIN_PASSWORD=VeryStrongPassword123!
```
