# 📝 Commands Cheat Sheet

## 🔧 First Time Setup Commands

### Backend Setup

```powershell
# 1. Navigate to project
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"

# 2. Create virtual environment
python -m venv venv

# 3. Activate virtual environment (Windows PowerShell)
.\venv\Scripts\Activate.ps1

# 4. Navigate to backend
cd backend

# 5. Install dependencies
pip install -r requirements.txt

# 6. Create .env file (copy from example)
Copy-Item .env.example .env

# 7. Edit .env file (add your API keys)
notepad .env

# 8. Run migrations
python manage.py makemigrations
python manage.py migrate

# 9. (Optional) Create superuser for admin panel
python manage.py createsuperuser

# 10. Start Django server
python manage.py runserver
```

### Frontend Setup (New Terminal)

```powershell
# 1. Navigate to frontend
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"

# 2. Install dependencies
npm install

# 3. Start React server
npm start
```

---

## 🔄 Daily Use Commands

### Start Backend

```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
.\venv\Scripts\Activate.ps1
cd backend
python manage.py runserver
```

### Start Frontend (New Terminal)

```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"
npm start
```

---

## 🛑 Stop Commands

### Stop Backend
```
Ctrl + C
```

### Stop Frontend
```
Ctrl + C
```

### Deactivate Virtual Environment
```powershell
deactivate
```

---

## 🔍 Verification Commands

### Check Python Version
```powershell
python --version
# Should show: Python 3.8.x or higher
```

### Check Node.js Version
```powershell
node --version
# Should show: v14.x.x or higher
```

### Check npm Version
```powershell
npm --version
# Should show: 6.x.x or higher
```

### Check if Virtual Environment is Active
```powershell
# You should see (venv) at the start of your command line
# Example: (venv) PS C:\Users\admin\Documents\Git Cloud\Hint_Generation>
```

### Test Backend API
```powershell
# Open browser and visit:
# http://127.0.0.1:8000/api/
```

### Test Frontend
```powershell
# Open browser and visit:
# http://localhost:3000
```

---

## 🗄️ Database Commands

### Create New Migrations
```powershell
python manage.py makemigrations
```

### Apply Migrations
```powershell
python manage.py migrate
```

### Reset Database (⚠️ Deletes all data)
```powershell
# Delete database file
Remove-Item db.sqlite3

# Recreate database
python manage.py migrate
```

### Access Django Shell
```powershell
python manage.py shell
```

---

## 📦 Package Management

### Backend (Python)

```powershell
# Install new package
pip install package_name

# Update requirements.txt
pip freeze > requirements.txt

# Install from requirements.txt
pip install -r requirements.txt

# Upgrade pip
python -m pip install --upgrade pip
```

### Frontend (Node.js)

```powershell
# Install new package
npm install package_name

# Install dev dependency
npm install --save-dev package_name

# Update all packages
npm update

# Install from package.json
npm install

# Clear cache and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

---

## 🐛 Troubleshooting Commands

### Kill Process on Port 8000 (Backend)
```powershell
# Find process
netstat -ano | findstr :8000

# Kill process (replace <PID> with actual process ID)
taskkill /PID <PID> /F
```

### Kill Process on Port 3000 (Frontend)
```powershell
# Find process
netstat -ano | findstr :3000

# Kill process (replace <PID> with actual process ID)
taskkill /PID <PID> /F
```

### Clear Python Cache
```powershell
# Remove __pycache__ directories
Get-ChildItem -Recurse -Directory -Filter __pycache__ | Remove-Item -Recurse -Force
```

### Reinstall Backend Dependencies
```powershell
pip uninstall -r requirements.txt -y
pip install -r requirements.txt
```

### Reinstall Frontend Dependencies
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

---

## 📊 Useful Django Commands

### Create Superuser
```powershell
python manage.py createsuperuser
```

### Run Tests
```powershell
python manage.py test
```

### Collect Static Files
```powershell
python manage.py collectstatic
```

### Check for Issues
```powershell
python manage.py check
```

### Show Migrations
```powershell
python manage.py showmigrations
```

---

## 🎨 Useful React Commands

### Build for Production
```powershell
npm run build
```

### Run Tests
```powershell
npm test
```

### Eject (⚠️ Irreversible)
```powershell
npm run eject
```

---

## 🔐 Environment Variables

### View Environment Variables (Windows)
```powershell
Get-Content backend\.env
```

### Edit Environment Variables
```powershell
notepad backend\.env
```

### Example .env Content
```env
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx
LANGSMITH_API_KEY=lsv2_pt_xxxxxxxxxxxxx
LANGSMITH_PROJECT=hint-generation-system
LANGSMITH_TRACING_V2=true
```

---

## 📁 Navigation Commands

### Go to Project Root
```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
```

### Go to Backend
```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\backend"
```

### Go to Frontend
```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"
```

### Go Back One Directory
```powershell
cd ..
```

### List Files
```powershell
dir
# or
ls
```

---

## 🔄 Git Commands (Optional)

### Check Status
```powershell
git status
```

### Add Files
```powershell
git add .
```

### Commit Changes
```powershell
git commit -m "Your commit message"
```

### Push to Remote
```powershell
git push
```

### Pull from Remote
```powershell
git pull
```

---

## 📝 Quick Reference

| Task | Command |
|------|---------|
| Activate venv | `.\venv\Scripts\Activate.ps1` |
| Start backend | `python manage.py runserver` |
| Start frontend | `npm start` |
| Stop server | `Ctrl + C` |
| Install Python deps | `pip install -r requirements.txt` |
| Install Node deps | `npm install` |
| Run migrations | `python manage.py migrate` |
| Create superuser | `python manage.py createsuperuser` |

---

## 🎯 Complete Startup Sequence

### Terminal 1 (Backend):
```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
.\venv\Scripts\Activate.ps1
cd backend
python manage.py runserver
```

### Terminal 2 (Frontend):
```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"
npm start
```

### Browser:
```
http://localhost:3000
```

---

**💡 Tip:** Bookmark this page for quick reference!

