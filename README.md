# Buyer Portal

This is a small full-stack buyer portal app made for a real estate broker.
It includes user login/register (JWT auth), a dashboard, and a feature where users can save their favourite properties.

Passwords are stored safely using bcrypt hashing (not plain text).

# Tech Used
Backend: Node.js, Express, JWT, bcrypt, CORS
Database: JSON file (store.json) – simple and easy to reset
Frontend: React, React Router, Axios, Bootstrap

# Requirements
Node.js (version 18 or higher)
npm

# How to Run the Project

1. Start Backend (API)
cd backend
npm install
npm start

Runs on: http://localhost:4000

Optional settings (env variables):
PORT → API port (default: 4000)
CLIENT_ORIGIN → frontend URL (default: http://localhost:3000)
JWT_SECRET → secret key for tokens

2. Start Frontend
Open another terminal:
cd frontend
npm install
npm start

Runs on: http://localhost:3000

Frontend automatically connects to backend using proxy.

# How the App Works (Simple Flow)

# Register
Open app → Create account
Enter name, email, password

# Dashboard
After login, you’ll see:
Your name
Your role (buyer)
Favourite properties (empty at first)
Property listings

# Add Favourite
Click "Add to favourites" on any property
It will appear in your favourites list

# Remove Favourite
You can remove it anytime

# Login Again
Logout and login again → favourites are still saved

# Features Covered
User register & login (JWT authentication)
Passwords stored securely (bcrypt)
Dashboard with user info + favourites
Add/remove favourites
Each user sees only their own data
Error handling (proper messages)
Simple database using JSON file
Clean frontend & backend separation

# API Endpoints (Simple)
GET    /api/health            Check server
POST   /api/auth/register     Create account
POST   /api/auth/login        Login
GET    /api/auth/me           Get user info
GET    /api/dashboard         Dashboard data
GET    /api/favourites        Get favourites
POST   /api/favourites        Add favourite
DELETE /api/favourites/:id    Remove favourite

# Project Structure
backend/
  server.js
  models/db.js
  routes/
  middleware/

frontend/
  src/
    components/
    context/
    api/

# Reset Data

To reset everything:
Delete backend/data/store.json
Restart backend

This will clear users and favourites and reload default properties.