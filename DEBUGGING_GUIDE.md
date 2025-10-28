# 🐛 Debugging Guide - Page Not Found Error

## 🎯 Quick Fix Steps

### Step 1: Start the Backend Server

**Open Terminal/PowerShell:**

```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Navigate to backend
cd backend

# Start Django server
python manage.py runserver
```

**Expected Output:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

✅ **Keep this terminal open!**

---

### Step 2: Test Backend in Browser

Open your browser and visit these URLs:

#### Test 1: Django Root
```
http://127.0.0.1:8000/
```
**Expected:** Django default page or 404 (this is OK)

#### Test 2: API Root (IMPORTANT)
```
http://127.0.0.1:8000/api/
```
**Expected:** Django REST Framework browsable API page showing:
```json
{
    "hints": "http://127.0.0.1:8000/api/hints/"
}
```

#### Test 3: Hints Endpoint
```
http://127.0.0.1:8000/api/hints/
```
**Expected:** List of hints (empty array `[]` is OK)

---

### Step 3: Test with Postman (Recommended)

#### 🔹 Test 1: Request Hint Endpoint

**Method:** `POST`  
**URL:** `http://127.0.0.1:8000/api/hints/request_hint/`  
**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "user_id": 123,
  "problem_id": 1,
  "user_code": "def twoSum(nums, target):\n    # I'm stuck\n    pass",
  "problem_data": {
    "title": "Two Sum",
    "description": "Find two numbers that add up to target",
    "difficulty": "Medium"
  },
  "user_progress": {
    "attempts": 1,
    "failed_attempts": 0,
    "hint_level": 1
  }
}
```

**Expected Response (200 OK):**
```json
{
  "hint": {
    "hint_text": "Consider using a hash map...",
    "hint_type": "conceptual",
    "hint_level": 1
  },
  "evaluation": {
    "overall_score": 0.85,
    "safety_score": 0.90,
    "helpfulness_score": 0.80,
    ...
  },
  "user_progress": {
    "attempts": 1,
    "failed_attempts": 0,
    "hint_level": 1
  }
}
```

#### 🔹 Test 2: Auto-Trigger Check

**Method:** `POST`  
**URL:** `http://127.0.0.1:8000/api/hints/check_auto_trigger/`  
**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "user_id": 123,
  "problem_id": 1,
  "user_progress": {
    "attempts": 5,
    "failed_attempts": 3,
    "hint_level": 1,
    "last_activity": "2025-01-28T10:00:00Z"
  }
}
```

**Expected Response (200 OK):**
```json
{
  "should_trigger": true,
  "reason": "User has 3 failed attempts and has been inactive for 5+ minutes"
}
```

---

### Step 4: Start Frontend

**Open NEW Terminal/PowerShell:**

```powershell
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"

# Start React server
npm start
```

**Expected:** Browser opens at `http://localhost:3000`

---

## 🔍 Common Issues & Solutions

### Issue 1: "Page Not Found" at http://localhost:3000

**Cause:** Frontend is not running or crashed

**Solution:**
```powershell
# In frontend terminal
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation\frontend"
npm start
```

---

### Issue 2: "Page Not Found" at http://127.0.0.1:8000/api/

**Cause:** Backend is not running

**Solution:**
```powershell
# In backend terminal
cd "c:\Users\admin\Documents\Git Cloud\Hint_Generation"
.\venv\Scripts\Activate.ps1
cd backend
python manage.py runserver
```

---

### Issue 3: Backend starts but API returns 404

**Cause:** Wrong URL or endpoint doesn't exist

**Check:**
- ✅ URL is `http://127.0.0.1:8000/api/` (not `http://localhost:8000/api/`)
- ✅ URL ends with `/` (slash is important)
- ✅ Using correct endpoint: `/api/hints/request_hint/`

---

### Issue 4: CORS Error in Browser Console

**Error:**
```
Access to XMLHttpRequest at 'http://127.0.0.1:8000/api/hints/request_hint/' 
from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Solution:** Check `backend/hint_system/settings.py`

```python
INSTALLED_APPS = [
    ...
    'corsheaders',  # ← Must be here
    ...
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # ← Must be FIRST
    'django.middleware.common.CommonMiddleware',
    ...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

---

### Issue 5: "Module not found" Error

**Error:**
```
ModuleNotFoundError: No module named 'django'
```

**Solution:**
```powershell
# Make sure virtual environment is activated
# You should see (venv) in your terminal
.\venv\Scripts\Activate.ps1

# Reinstall dependencies
pip install -r requirements.txt
```

---

### Issue 6: API Key Error

**Error in backend terminal:**
```
OpenRouter API key not found
```

**Solution:**
1. Check `.env` file exists in `backend/` directory
2. Open `.env` and verify:
```env
OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here
```
3. Restart Django server

---

## 📊 Verification Checklist

Before testing frontend, verify:

- [ ] Backend terminal shows "Starting development server at http://127.0.0.1:8000/"
- [ ] No red errors in backend terminal
- [ ] Can access http://127.0.0.1:8000/api/ in browser
- [ ] Can see hints endpoint at http://127.0.0.1:8000/api/hints/
- [ ] Postman test returns 200 OK (if testing with Postman)
- [ ] `.env` file has valid OPENROUTER_API_KEY
- [ ] Virtual environment is activated (see `(venv)` in terminal)

---

## 🧪 Testing Workflow

### Recommended Order:

1. ✅ **Start Backend** → Verify it's running
2. ✅ **Test in Browser** → Visit http://127.0.0.1:8000/api/
3. ✅ **Test in Postman** → Send POST request to `/api/hints/request_hint/`
4. ✅ **Start Frontend** → Run `npm start`
5. ✅ **Test Full Flow** → Use the UI to request hints

---

## 🎯 Postman Collection (Optional)

You can import this into Postman:

```json
{
  "info": {
    "name": "Hint Generation API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Request Hint",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"user_id\": 123,\n  \"problem_id\": 1,\n  \"user_code\": \"def twoSum(nums, target):\\n    pass\",\n  \"problem_data\": {\n    \"title\": \"Two Sum\",\n    \"description\": \"Find two numbers that add up to target\",\n    \"difficulty\": \"Medium\"\n  },\n  \"user_progress\": {\n    \"attempts\": 1,\n    \"failed_attempts\": 0,\n    \"hint_level\": 1\n  }\n}"
        },
        "url": {
          "raw": "http://127.0.0.1:8000/api/hints/request_hint/",
          "protocol": "http",
          "host": ["127", "0", "0", "1"],
          "port": "8000",
          "path": ["api", "hints", "request_hint", ""]
        }
      }
    },
    {
      "name": "Check Auto Trigger",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"user_id\": 123,\n  \"problem_id\": 1,\n  \"user_progress\": {\n    \"attempts\": 5,\n    \"failed_attempts\": 3,\n    \"hint_level\": 1\n  }\n}"
        },
        "url": {
          "raw": "http://127.0.0.1:8000/api/hints/check_auto_trigger/",
          "protocol": "http",
          "host": ["127", "0", "0", "1"],
          "port": "8000",
          "path": ["api", "hints", "check_auto_trigger", ""]
        }
      }
    }
  ]
}
```

---

## 📞 Still Getting Errors?

### Check Backend Terminal Output

Look for errors like:
- `ModuleNotFoundError` → Install dependencies
- `Port already in use` → Kill process on port 8000
- `API key not found` → Check .env file
- `Database error` → Run migrations

### Check Browser Console (F12)

Look for errors like:
- `Failed to fetch` → Backend not running
- `CORS error` → Check Django CORS settings
- `404 Not Found` → Check URL is correct

### Check Network Tab (F12 → Network)

When requesting hint:
- Status should be `200 OK`
- If `0` or `CORS` → CORS issue
- If `404` → Wrong URL
- If `500` → Backend error (check terminal)

---

## ✅ Success Indicators

You'll know everything is working when:

1. ✅ Backend terminal shows no errors
2. ✅ http://127.0.0.1:8000/api/ shows API root
3. ✅ Postman returns 200 OK with hint data
4. ✅ Frontend opens at http://localhost:3000
5. ✅ Can submit problem form
6. ✅ Can request hints successfully
7. ✅ Hints appear in the UI

---

**Next Step:** Follow the steps above in order, and let me know which step fails!

