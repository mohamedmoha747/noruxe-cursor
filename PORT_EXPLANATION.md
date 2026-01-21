# Port Configuration Explanation

## Port Numbers

### Backend Server: **Port 5000**
- This is where your Express.js API server runs
- Handles all API requests (`/api/*`)
- Socket.io server also runs here (on the same port)
- Defined in: `backend/server.js` line 60

### Frontend Server: **Port 3000**
- This is where your React app runs (via `npm start`)
- Serves the customer and admin interfaces
- Makes API calls to backend on port 5000

## Socket.io Configuration

### How It Works:
```
Frontend (Port 3000)  →  Connects to  →  Backend Socket.io (Port 5000)
```

### CORS Origin Configuration:
```javascript
origin: process.env.CLIENT_URL || "http://localhost:3000"
```

**This is CORRECT** because:
- The CORS `origin` specifies **where connections are coming FROM**
- Frontend runs on port 3000
- So we allow connections FROM port 3000 TO port 5000
- This is the standard setup for Socket.io

### Why Port 3000 in CORS?
- CORS origin = **Source** of the connection (Frontend)
- Socket.io server = **Destination** of the connection (Backend)
- Frontend (3000) connects to Backend (5000)
- So CORS allows: `3000 → 5000`

## Summary

| Service | Port | Purpose |
|---------|------|---------|
| Backend API | 5000 | Express server, API endpoints, Socket.io |
| Frontend | 3000 | React app, user interface |

**The code is CORRECT!** ✅

The Socket.io CORS origin pointing to port 3000 is correct because that's where the frontend (client) runs, and it needs permission to connect to the Socket.io server on port 5000.
