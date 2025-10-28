# 🎯 START HERE - Complete Guide

Welcome! This is your one-stop guide to get the Hint Generation System running locally.

---

## 📚 Documentation Index

Choose the guide that fits your needs:

### 🚀 For Quick Setup (Recommended)
- **[QUICK_START.md](QUICK_START.md)** - Fast setup in 8 minutes
- **[COMMANDS_CHEATSHEET.md](COMMANDS_CHEATSHEET.md)** - All commands in one place

### 📖 For Detailed Instructions
- **[RUN_LOCALLY.md](RUN_LOCALLY.md)** - Complete step-by-step guide with troubleshooting
- **[WHAT_TO_EXPECT.md](WHAT_TO_EXPECT.md)** - Visual guide showing expected output

### 🎨 For Understanding the Frontend
- **[FRONTEND_STRUCTURE.md](FRONTEND_STRUCTURE.md)** - Complete frontend architecture
- **[frontend/README.md](frontend/README.md)** - Frontend-specific documentation

### 🔧 For Backend Information
- **[backend/README.md](backend/README.md)** - Backend API documentation

---

## ⚡ Super Quick Start (3 Steps)

### 1️⃣ Setup Backend (Terminal 1)

```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
python -m venv venv
.\venv\Scripts\Activate.ps1
cd backend
pip install -r requirements.txt

# Create .env file and add your API keys
Copy-Item .env.example .env
notepad .env  # Add your OPENROUTER_API_KEY

python manage.py migrate
python manage.py runserver
```

### 2️⃣ Setup Frontend (Terminal 2)

```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"
npm install
npm start
```

### 3️⃣ Test in Browser

Open http://localhost:3000 and:
1. Enter User ID: `123`
2. Enter Problem ID: `1`
3. Fill in problem details
4. Write code and request a hint!

---

## 📋 Prerequisites Checklist

Before you start, make sure you have:

- [ ] **Python 3.8+** - [Download](https://www.python.org/downloads/)
- [ ] **Node.js 14+** - [Download](https://nodejs.org/)
- [ ] **OpenRouter API Key** - [Get it here](https://openrouter.ai/)
- [ ] **Text Editor** (VS Code, Notepad++, etc.)
- [ ] **Internet Connection** (for API calls)

### Check Your Versions:

```powershell
python --version   # Should be 3.8 or higher
node --version     # Should be 14 or higher
npm --version      # Should be 6 or higher
```

---

## 🗂️ Project Structure

```
Hint_Generation/
│
├── backend/                    # Django REST API
│   ├── hint_system/           # Django project settings
│   ├── hints/                 # Main app (models, views, AI logic)
│   ├── manage.py              # Django management script
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example          # Environment variables template
│   └── db.sqlite3            # SQLite database (created after migration)
│
├── frontend/                  # React application
│   ├── public/               # Static files
│   ├── src/                  # React source code
│   │   ├── components/       # React components
│   │   ├── services/         # API service
│   │   ├── App.jsx          # Main app component
│   │   └── index.js         # Entry point
│   ├── package.json         # Node dependencies
│   └── node_modules/        # Installed packages (after npm install)
│
├── venv/                     # Python virtual environment (after creation)
│
└── Documentation Files:
    ├── START_HERE.md         # This file
    ├── QUICK_START.md        # Quick setup guide
    ├── RUN_LOCALLY.md        # Detailed setup guide
    ├── COMMANDS_CHEATSHEET.md # All commands
    ├── WHAT_TO_EXPECT.md     # Visual guide
    └── FRONTEND_STRUCTURE.md  # Frontend architecture
```

---

## 🔑 Getting API Keys

### OpenRouter API Key (Required)

1. Go to [https://openrouter.ai/](https://openrouter.ai/)
2. Sign up for an account
3. Navigate to "API Keys" section
4. Click "Create API Key"
5. Copy the key (starts with `sk-or-v1-...`)
6. Add to `backend/.env` file

### LangSmith API Key (Optional)

1. Go to [https://smith.langchain.com/](https://smith.langchain.com/)
2. Sign up for an account
3. Navigate to "Settings" → "API Keys"
4. Create a new API key
5. Copy the key (starts with `lsv2_pt_...`)
6. Add to `backend/.env` file

---

## 🎯 What This System Does

### For Students:
- 📝 Enter a coding problem
- 💻 Write code in an interactive editor
- 💡 Request intelligent hints when stuck
- 📊 Track your progress and attempts
- 🤖 Get automatic hints if you're struggling

### For Educators:
- 🎓 Provide adaptive learning support
- 📈 Monitor student progress
- 🔍 Analyze hint effectiveness
- 🛡️ Ensure hints don't give away solutions

### AI Features:
- **Context-Aware**: Analyzes your code and progress
- **Progressive**: Hints get more detailed as needed
- **Safe**: Doesn't reveal the complete solution
- **Pedagogical**: Focuses on learning, not just solving

---

## 🚀 Running the System

### First Time Setup:

1. **Backend Setup** (5 minutes)
   - Create virtual environment
   - Install Python packages
   - Configure API keys
   - Run database migrations
   - Start Django server

2. **Frontend Setup** (3 minutes)
   - Install Node packages
   - Start React development server

### Daily Use:

**Terminal 1 (Backend):**
```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
.\venv\Scripts\Activate.ps1
cd backend
python manage.py runserver
```

**Terminal 2 (Frontend):**
```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"
npm start
```

---

## 🌐 Access Points

Once running, you can access:

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Main user interface |
| **Backend API** | http://127.0.0.1:8000/api/ | REST API endpoints |
| **Admin Panel** | http://127.0.0.1:8000/admin/ | Django admin (after creating superuser) |

---

## 🎨 Features Overview

### 1. Problem Setup
- Enter problem details
- Set difficulty level
- Provide description

### 2. Code Editor
- Monaco Editor (VS Code engine)
- Syntax highlighting
- Line numbers
- Dark theme

### 3. Hint System
- Request hints on-demand
- Auto-trigger when stuck
- Progressive hint levels (1-5)
- Multiple hint types:
  - 💡 Conceptual
  - 🎯 Approach
  - ⚙️ Implementation
  - 🐛 Debug

### 4. Progress Tracking
- Attempts count
- Failed attempts
- Current hint level
- Status indicator

### 5. Evaluation Metrics
- Safety score
- Helpfulness score
- Quality score
- Progress alignment
- Pedagogical value

---

## 🐛 Common Issues & Solutions

### Issue: "Port already in use"
**Solution:** Kill the process or use a different port
```powershell
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Issue: "Module not found"
**Solution:** Activate virtual environment and reinstall
```powershell
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### Issue: "CORS error"
**Solution:** Check Django settings include:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

### Issue: "API key error"
**Solution:** Check `.env` file has valid keys
```env
OPENROUTER_API_KEY=sk-or-v1-xxxxx
```

---

## 📞 Getting Help

### Step 1: Check Documentation
- Read the relevant guide from the index above
- Check [WHAT_TO_EXPECT.md](WHAT_TO_EXPECT.md) for expected output

### Step 2: Check Logs
- **Backend**: Look at the Django terminal for errors
- **Frontend**: Check browser console (F12)
- **Network**: Check Network tab in DevTools

### Step 3: Verify Setup
- Both servers running?
- Virtual environment activated?
- API keys configured?
- Dependencies installed?

---

## 🎓 Learning Path

### Beginner:
1. Start with [QUICK_START.md](QUICK_START.md)
2. Follow the commands exactly
3. Test with simple problems

### Intermediate:
1. Read [RUN_LOCALLY.md](RUN_LOCALLY.md)
2. Understand the architecture
3. Customize the system

### Advanced:
1. Study [FRONTEND_STRUCTURE.md](FRONTEND_STRUCTURE.md)
2. Explore the backend code
3. Add new features

---

## 🔄 Next Steps

After getting the system running:

1. ✅ Test with different problems
2. ✅ Try the auto-hint feature
3. ✅ Explore the Django admin panel
4. ✅ Monitor the evaluation metrics
5. ✅ Customize the UI (optional)
6. ✅ Add more problems (optional)

---

## 📊 System Requirements

### Minimum:
- **OS**: Windows 10, macOS 10.14, Ubuntu 18.04
- **RAM**: 4 GB
- **Storage**: 2 GB free space
- **Internet**: Required for API calls

### Recommended:
- **OS**: Windows 11, macOS 12+, Ubuntu 20.04+
- **RAM**: 8 GB
- **Storage**: 5 GB free space
- **Internet**: Broadband connection

---

## 🎉 Ready to Start?

Choose your path:

- **Quick Setup**: Go to [QUICK_START.md](QUICK_START.md)
- **Detailed Setup**: Go to [RUN_LOCALLY.md](RUN_LOCALLY.md)
- **Just Commands**: Go to [COMMANDS_CHEATSHEET.md](COMMANDS_CHEATSHEET.md)

---

**Good luck! 🚀**

