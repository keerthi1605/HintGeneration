# Quick Setup Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Start Backend Server
Make sure your Django backend is running:
```bash
cd backend
python manage.py runserver
```

### Step 3: Start Frontend
```bash
cd frontend
npm start
```

The app will open at `http://localhost:3000`

## 📋 What You'll See

1. **Problem Setup Form**: Enter user ID, problem details
2. **Code Editor**: Write your solution
3. **Hint System**: Request hints when stuck
4. **Progress Tracker**: Monitor your attempts
5. **Evaluation Metrics**: See hint quality scores

## 🎯 Quick Test

1. User ID: `123`
2. Problem ID: `1`
3. Title: `Two Sum`
4. Description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.`
5. Write some code in the editor
6. Click "Request Hint"

## ⚙️ Configuration

- Backend URL: `src/services/api.js` (default: `http://127.0.0.1:8000/api`)
- Auto-check interval: `src/App.jsx` (default: 30 seconds)

## 🐛 Common Issues

**CORS Error?**
- Check Django settings: `CORS_ALLOWED_ORIGINS` includes `http://localhost:3000`

**Can't connect to backend?**
- Verify backend is running on port 8000
- Check API URL in `src/services/api.js`

**Monaco Editor not loading?**
- Clear cache and reload
- Run `npm install` again

## 📦 Dependencies

- React 18.2.0
- Monaco Editor (VS Code editor)
- Axios (API calls)
- React Toastify (notifications)

Enjoy coding with AI-powered hints! 🎓

