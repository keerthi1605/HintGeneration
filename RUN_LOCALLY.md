# 🚀 Complete Guide to Run Hint Generation System Locally

## 📋 Prerequisites

Before starting, make sure you have:

- ✅ **Python 3.8+** installed ([Download](https://www.python.org/downloads/))
- ✅ **Node.js 14+** and npm installed ([Download](https://nodejs.org/))
- ✅ **Git** installed (optional, for cloning)
- ✅ **OpenRouter API Key** (for AI hint generation)
- ✅ **LangSmith API Key** (optional, for tracing)

---

## 🔧 Part 1: Backend Setup (Django)

### Step 1: Open Terminal/Command Prompt

Navigate to your project directory:
```bash
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
```

### Step 2: Create Virtual Environment

**Windows (PowerShell):**
```powershell
python -m venv venv
```

**Mac/Linux:**
```bash
python3 -m venv venv
```

### Step 3: Activate Virtual Environment

**Windows (PowerShell):**
```powershell
.\venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```cmd
venv\Scripts\activate.bat
```

**Mac/Linux:**
```bash
source venv/bin/activate
```

You should see `(venv)` at the beginning of your command line.

### Step 4: Navigate to Backend Directory

```bash
cd backend
```

### Step 5: Install Python Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- Django
- Django REST Framework
- Django CORS Headers
- LangChain
- OpenAI
- ChromaDB
- And other dependencies

### Step 6: Create Environment File

Create a file named `.env` in the `backend` directory:

**Windows (PowerShell):**
```powershell
New-Item -Path .env -ItemType File
notepad .env
```

**Mac/Linux:**
```bash
touch .env
nano .env
```

Add the following content (replace with your actual API keys):
```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
LANGSMITH_API_KEY=your_langsmith_api_key_here
LANGSMITH_PROJECT=hint-generation-system
LANGSMITH_TRACING_V2=true
LANGSMITH_ENDPOINT=https://api.smith.langchain.com
```

**How to get API keys:**
- **OpenRouter**: Sign up at [https://openrouter.ai/](https://openrouter.ai/)
- **LangSmith**: Sign up at [https://smith.langchain.com/](https://smith.langchain.com/) (optional)

Save and close the file.

### Step 7: Run Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

You should see output like:
```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, hints, sessions
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  ...
```

### Step 8: Create Superuser (Optional)

To access Django admin panel:
```bash
python manage.py createsuperuser
```

Follow the prompts to create username, email, and password.

### Step 9: Start Django Backend Server

```bash
python manage.py runserver
```

You should see:
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

✅ **Backend is now running!** Keep this terminal open.

---

## 🎨 Part 2: Frontend Setup (React)

### Step 10: Open a NEW Terminal/Command Prompt

**Important:** Don't close the backend terminal. Open a new one.

Navigate to your project directory:
```bash
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
```

### Step 11: Navigate to Frontend Directory

```bash
cd frontend
```

### Step 12: Install Node.js Dependencies

```bash
npm install
```

This will install:
- React
- Monaco Editor
- Axios
- React Toastify
- And other dependencies

This may take 2-5 minutes. You'll see a progress bar.

### Step 13: Start React Development Server

```bash
npm start
```

The app will automatically open in your browser at:
```
http://localhost:3000
```

If it doesn't open automatically, manually open your browser and go to that URL.

✅ **Frontend is now running!**

---

## 🎯 Part 3: Testing the Application

### Step 14: Set Up a Problem

1. **Enter User ID**: Type any number (e.g., `123`)
2. **Enter Problem ID**: Type any number (e.g., `1`)
3. **Problem Title**: `Two Sum`
4. **Difficulty**: Select `Medium`
5. **Problem Description**: 
   ```
   Given an array of integers nums and an integer target, 
   return indices of the two numbers such that they add up to target.
   
   You may assume that each input would have exactly one solution, 
   and you may not use the same element twice.
   ```
6. Click **"Start Coding"**

### Step 15: Write Some Code

In the code editor, write:
```python
def twoSum(nums, target):
    # I'm not sure how to solve this
    for i in range(len(nums)):
        pass
```

### Step 16: Request a Hint

Click the **"💡 Request Hint"** button.

Wait 5-10 seconds for the AI to generate a hint.

### Step 17: View Results

You should see:
- ✅ A hint displayed in the "Hints History" section
- ✅ Your progress updated (attempts, hint level)
- ✅ Evaluation metrics showing hint quality scores

### Step 18: Try Auto-Hint (Optional)

1. Enable the **"🤖 Auto-check for hints"** toggle
2. The system will automatically check every 30 seconds
3. If you're stuck (3+ failed attempts + 5+ min inactivity), it will auto-suggest hints

---

## 🔍 Verification Checklist

### Backend Verification:

Open a new browser tab and visit:
- **API Root**: http://127.0.0.1:8000/api/
- **Admin Panel**: http://127.0.0.1:8000/admin/ (login with superuser credentials)

You should see the Django REST Framework browsable API.

### Frontend Verification:

Check the browser console (F12 → Console tab):
- ✅ No red errors
- ✅ You might see some logs from the app

### Network Verification:

In browser DevTools (F12 → Network tab):
- When you request a hint, you should see:
  - `POST` request to `http://127.0.0.1:8000/api/hints/request_hint/`
  - Status: `200 OK`

---

## 🐛 Troubleshooting

### Problem: Backend won't start

**Error:** `No module named 'django'`
```bash
# Make sure virtual environment is activated
# You should see (venv) in your terminal
pip install -r requirements.txt
```

**Error:** `Port 8000 is already in use`
```bash
# Kill the process using port 8000
# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux:
lsof -ti:8000 | xargs kill -9
```

### Problem: Frontend won't start

**Error:** `npm: command not found`
- Install Node.js from https://nodejs.org/

**Error:** `Port 3000 is already in use`
- The terminal will ask if you want to use a different port
- Type `Y` and press Enter

### Problem: CORS Error

**Error in browser console:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:** Check `backend/hint_system/settings.py`:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

Make sure `corsheaders` is in `INSTALLED_APPS` and `MIDDLEWARE`.

### Problem: API Key Error

**Error:** `OpenRouter API key not found`

**Solution:**
1. Check `.env` file exists in `backend/` directory
2. Verify `OPENROUTER_API_KEY=your_actual_key` (no quotes, no spaces)
3. Restart the Django server

### Problem: Hints not generating

**Check:**
1. Backend terminal - look for error messages
2. Browser console (F12) - check for network errors
3. Verify API key is valid
4. Check internet connection (API calls need internet)

### Problem: Monaco Editor not loading

**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## 📊 Expected Terminal Output

### Backend Terminal (Django):
```
System check identified no issues (0 silenced).
January 01, 2024 - 12:00:00
Django version 5.2, using settings 'hint_system.settings'
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.

[2024-01-01 12:00:00] INFO hints.views 🚀 Initializing HintViewSet...
[2024-01-01 12:00:00] INFO hints.views ✅ HintViewSet initialized successfully
```

### Frontend Terminal (React):
```
Compiled successfully!

You can now view hint-generation-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.1.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.

webpack compiled successfully
```

---

## 🎉 Success!

If you see both servers running and can access the app at `http://localhost:3000`, you're all set!

### What's Running:

1. **Backend (Django)**: http://127.0.0.1:8000
   - Handles hint generation
   - Manages database
   - Provides REST API

2. **Frontend (React)**: http://localhost:3000
   - User interface
   - Code editor
   - Hint display

---

## 🛑 Stopping the Servers

### To Stop Backend:
In the backend terminal, press: `Ctrl + C`

### To Stop Frontend:
In the frontend terminal, press: `Ctrl + C`

### To Deactivate Virtual Environment:
```bash
deactivate
```

---

## 🔄 Running Again Later

### Quick Start (After Initial Setup):

**Terminal 1 (Backend):**
```bash
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
.\venv\Scripts\Activate.ps1
cd backend
python manage.py runserver
```

**Terminal 2 (Frontend):**
```bash
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"
npm start
```

---

## 📞 Need Help?

- Check the error messages in both terminals
- Look at browser console (F12)
- Verify all prerequisites are installed
- Make sure API keys are set correctly
- Ensure both servers are running simultaneously

Happy coding with AI-powered hints! 🎓✨

