# Default Admin Account

## Automatic Default Admin Creation

The system now **automatically creates a default admin account** when the server starts for the first time (if no admin exists).

## Default Credentials

**Email:** `admin@norukks.com`  
**Password:** `admin123`

**Login URL:** http://localhost:3000/admin/login

---

## How It Works

1. When the server starts, it checks if any admin account exists
2. If no admin exists, it automatically creates one with default credentials
3. You'll see a message in the console showing the credentials
4. You can login immediately with these credentials

---

## Customize Default Admin (Optional)

You can customize the default admin credentials by adding these to your `backend/.env` file:

```env
DEFAULT_ADMIN_USERNAME=admin
DEFAULT_ADMIN_EMAIL=admin@norukks.com
DEFAULT_ADMIN_PASSWORD=admin123
```

**Note:** If you don't set these, the system uses the defaults shown above.

---

## Security Warning

⚠️ **IMPORTANT:** Change the default password after first login!

1. Login with default credentials
2. Go to admin dashboard
3. Change your password (if password change feature is added)
4. Or create a new admin account and delete the default one

---

## First Time Setup

1. **Start the server:**
   ```bash
   npm run dev
   ```

2. **Look for this message in console:**
   ```
   ========================================
   ✅ Default Admin Account Created!
   ========================================
   Email: admin@norukks.com
   Password: admin123
   ========================================
   ```

3. **Login at:** http://localhost:3000/admin/login

---

## If Admin Already Exists

If an admin account already exists, you'll see:
```
Admin account(s) already exist (1 admin(s) found)
```

In this case, use your existing admin credentials to login.

---

## Reset Default Admin

If you want to reset to default admin:

1. Delete all admin accounts from MongoDB:
   ```javascript
   // In MongoDB shell or MongoDB Compass
   db.adminusers.deleteMany({})
   ```

2. Restart the server - default admin will be created automatically

---

## Production Deployment

**For production, make sure to:**

1. Set strong default credentials in `.env`:
   ```env
   DEFAULT_ADMIN_PASSWORD=YourStrongPassword123!
   ```

2. Change password immediately after deployment

3. Use environment variables, never hardcode passwords

4. Enable HTTPS

5. Use strong JWT_SECRET
