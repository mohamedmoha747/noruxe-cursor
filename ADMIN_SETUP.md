# Admin Account Setup Guide

## 🎉 Default Admin Account (Automatic)

**Good News!** The system now **automatically creates a default admin account** when you start the server for the first time!

### Default Credentials:
- **Email:** `admin@norukks.com`
- **Password:** `admin123`
- **Login URL:** http://localhost:3000/admin/login

Just start your server with `npm run dev` and the default admin will be created automatically!

---

## Manual Admin Account Creation (Optional)

If you want to create a custom admin account, there are **3 ways** to do this:

---

## Method 1: Using Script (Easiest) ⭐

Run this command in your terminal:

```bash
npm run create-admin
```

Then follow the prompts:
- Enter username (e.g., `admin`)
- Enter email (e.g., `admin@norukks.com`)
- Enter password (e.g., `admin123`)

**Example:**
```
Enter username: admin
Enter email: admin@norukks.com
Enter password: admin123
```

---

## Method 2: Using curl (Command Line)

```bash
curl -X POST http://localhost:5000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"admin\",\"email\":\"admin@norukks.com\",\"password\":\"admin123\"}"
```

**Note:** Use `\` instead of `^` on Mac/Linux:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@norukks.com","password":"admin123"}'
```

---

## Method 3: Using Postman/Thunder Client

1. Open Postman or Thunder Client
2. Create a new **POST** request
3. URL: `http://localhost:5000/api/auth/register`
4. Headers: `Content-Type: application/json`
5. Body (JSON):
```json
{
  "username": "admin",
  "email": "admin@norukks.com",
  "password": "admin123"
}
```
6. Click Send

---

## Default Admin Credentials (After Setup)

After creating the admin account using any method above:

**Login URL:** http://localhost:3000/admin/login

**Credentials:**
- **Email:** `admin@norukks.com` (or whatever email you used)
- **Password:** `admin123` (or whatever password you set)

---

## Quick Setup (Recommended)

### Option 1: Use Default Admin (Easiest) ⭐

1. **Start your servers:**
   ```bash
   npm run dev
   ```

2. **Look for this message in console:**
   ```
   ✅ Default Admin Account Created!
   Email: admin@norukks.com
   Password: admin123
   ```

3. **Login at:** http://localhost:3000/admin/login

### Option 2: Create Custom Admin

1. **Start your servers:**
   ```bash
   npm run dev
   ```

2. **In a new terminal, create admin:**
   ```bash
   npm run create-admin
   ```

3. **Login at:** http://localhost:3000/admin/login

---

## Troubleshooting

### "Admin already exists" Error
- An admin account already exists in the database
- Use the existing credentials to login
- Or delete the existing admin from MongoDB and create a new one

### "Invalid credentials" Error
- Check if you're using the correct email and password
- Make sure the admin account was created successfully
- Check MongoDB connection

### Can't Connect to Server
- Make sure backend server is running on port 5000
- Check `npm run dev` is running
- Verify MongoDB is connected

---

## Security Note

⚠️ **Important:** Change the default password in production!

For production:
1. Use a strong password (min 8 characters, mix of letters, numbers, symbols)
2. Update JWT_SECRET in `.env` file
3. Use environment variables for sensitive data
4. Enable HTTPS

---

## After Login

Once logged in, you can:
1. ✅ View Dashboard with statistics
2. ✅ Manage Orders (view, update status)
3. ✅ Manage Menu (add, edit, delete items)
4. ✅ Manage Tables (create tables, generate QR codes)
5. ✅ Upload Banner image
