# ⚡ Quick Start Guide

## 🎯 First Time Setup

### 1️⃣ Backend Setup (5 minutes)

```bash
# Navigate to project
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"

# Create & activate virtual environment
python -m venv venv
.\venv\Scripts\Activate.ps1

# Install dependencies
cd backend
pip install -r requirements.txt

# Create .env file with your API keys
# OPENROUTER_API_KEY=your_key_here
# LANGSMITH_API_KEY=your_key_here

# Setup database
python manage.py migrate

# Start server
python manage.py runserver
```

✅ Backend running at: http://127.0.0.1:8000

---

### 2️⃣ Frontend Setup (3 minutes)

**Open NEW terminal:**

```bash
# Navigate to frontend
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"

# Install dependencies
npm install

# Start server
npm start
```

✅ Frontend opens at: http://localhost:3000

---

## 🔄 Running After First Setup

### Terminal 1 - Backend:
```bash
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
.\venv\Scripts\Activate.ps1
cd backend
python manage.py runserver
```

### Terminal 2 - Frontend:
```bash
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"
npm start
```

---

## 🧪 Quick Test

1. **User ID**: `123`
2. **Problem ID**: `1`
3. **Title**: `Two Sum`
4. **Description**: `Find two numbers that add up to target`
5. Write code → Click "Request Hint"

---

## 🛑 Stop Servers

Press `Ctrl + C` in both terminals

---

## 📁 File Structure

```
Hint_Generation/
├── backend/              # Django API
│   ├── manage.py
│   ├── requirements.txt
│   └── .env             # ⚠️ Add your API keys here
├── frontend/            # React UI
│   ├── src/
│   ├── package.json
│   └── node_modules/
└── venv/               # Python virtual environment
```

---

## 🔑 Required API Keys

Get from:
- **OpenRouter**: https://openrouter.ai/
- **LangSmith**: https://smith.langchain.com/ (optional)

Add to `backend/.env`:
```
OPENROUTER_API_KEY=sk-or-v1-xxxxx
LANGSMITH_API_KEY=lsv2_pt_xxxxx
```

---

## ⚠️ Common Issues

| Problem | Solution |
|---------|----------|
| Port 8000 in use | Kill process or use different port |
| CORS error | Check Django CORS settings |
| Module not found | Activate venv & run `pip install -r requirements.txt` |
| npm not found | Install Node.js |

---

## ✅ Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 14+ installed
- [ ] Virtual environment created
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] .env file created with API keys
- [ ] Database migrated
- [ ] Both servers running
- [ ] App opens in browser

---

**Need detailed help?** See `RUN_LOCALLY.md`

