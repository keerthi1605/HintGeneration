# 👀 What to Expect - Visual Guide

This guide shows you exactly what you should see at each step.

---

## 📋 Step 1: Activate Virtual Environment

### Command:
```powershell
.\venv\Scripts\Activate.ps1
```

### Expected Output:
```
(venv) PS C:\Users\admin\Documents\Git Cloud\Hint_Generation>
```

✅ **Success Indicator:** You see `(venv)` at the beginning of your prompt

---

## 📦 Step 2: Install Backend Dependencies

### Command:
```powershell
pip install -r requirements.txt
```

### Expected Output:
```
Collecting Django==5.2
  Downloading Django-5.2-py3-none-any.whl (8.2 MB)
     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 8.2/8.2 MB 5.2 MB/s eta 0:00:00
Collecting djangorestframework
  Downloading djangorestframework-3.14.0-py3-none-any.whl (1.1 MB)
...
Successfully installed Django-5.2 djangorestframework-3.14.0 ...
```

✅ **Success Indicator:** Ends with "Successfully installed..."

---

## 🗄️ Step 3: Run Migrations

### Command:
```powershell
python manage.py migrate
```

### Expected Output:
```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, hints, sessions
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  Applying admin.0001_initial... OK
  Applying admin.0002_logentry_remove_auto_add... OK
  Applying admin.0003_logentry_add_action_flag_choices... OK
  Applying contenttypes.0002_remove_content_type_name... OK
  Applying auth.0002_alter_permission_name_max_length... OK
  ...
  Applying hints.0001_initial... OK
  Applying sessions.0001_initial... OK
```

✅ **Success Indicator:** All migrations show "OK"

---

## 🚀 Step 4: Start Django Server

### Command:
```powershell
python manage.py runserver
```

### Expected Output:
```
Watching for file changes with StatReloader
Performing system checks...

System check identified no issues (0 silenced).
January 28, 2025 - 10:30:00
Django version 5.2, using settings 'hint_system.settings'
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.

[2025-01-28 10:30:00] INFO hints.views 🚀 Initializing HintViewSet...
[2025-01-28 10:30:00] INFO hints.rag_service 🔧 Initializing RAG Service...
[2025-01-28 10:30:00] INFO hints.rag_service ✅ RAG Service initialized successfully
[2025-01-28 10:30:00] INFO hints.views ✅ HintViewSet initialized successfully
```

✅ **Success Indicators:**
- "Starting development server at http://127.0.0.1:8000/"
- "System check identified no issues"
- Emoji logs showing initialization

❌ **Error Example:**
```
Error: That port is already in use.
```
**Solution:** Kill the process on port 8000 or use a different port

---

## 🎨 Step 5: Install Frontend Dependencies

### Command:
```powershell
npm install
```

### Expected Output:
```
npm WARN deprecated ...

added 1432 packages, and audited 1433 packages in 2m

152 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

✅ **Success Indicator:** "added X packages" and "found 0 vulnerabilities"

⚠️ **Warnings are OK:** npm warnings about deprecated packages are normal

---

## 🌐 Step 6: Start React Server

### Command:
```powershell
npm start
```

### Expected Output:
```
Compiled successfully!

You can now view hint-generation-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.1.100:3000

Note that the development build is not optimized.
To create a production build, use npm run build.

webpack compiled successfully
```

✅ **Success Indicators:**
- "Compiled successfully!"
- Browser automatically opens to http://localhost:3000

❌ **Error Example:**
```
? Something is already running on port 3000. Would you like to run the app on another port instead? (Y/n)
```
**Solution:** Type `Y` and press Enter

---

## 🌍 Step 7: Browser Opens

### What You Should See:

```
┌─────────────────────────────────────────────────────────┐
│  🎓 AI-Powered Hint Generation System                  │
│  Get intelligent hints to solve coding problems        │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  📝 Problem Setup                                       │
│                                                         │
│  User ID *                                              │
│  [                    ]                                 │
│                                                         │
│  Problem ID *                                           │
│  [                    ]                                 │
│                                                         │
│  Problem Title *                                        │
│  [                    ]                                 │
│                                                         │
│  Difficulty                                             │
│  [ Medium ▼ ]                                           │
│                                                         │
│  Problem Description *                                  │
│  [                                        ]             │
│  [                                        ]             │
│                                                         │
│  [ Start Coding ]                                       │
└─────────────────────────────────────────────────────────┘
```

✅ **Success Indicators:**
- Purple gradient header
- White form with input fields
- "Start Coding" button visible

---

## 📝 Step 8: Fill Out Form

### Example Input:

```
User ID: 123
Problem ID: 1
Problem Title: Two Sum
Difficulty: Medium
Problem Description: Given an array of integers nums and an integer target, 
return indices of the two numbers such that they add up to target.
```

### After Clicking "Start Coding":

You should see a **toast notification** (top-right):
```
✅ Problem setup complete! Start coding.
```

---

## 💻 Step 9: Workspace View

### What You Should See:

```
┌─────────────────────────────────────────────────────────┐
│  Two Sum                    [Medium]         [🔄 Reset] │
└─────────────────────────────────────────────────────────┘

Left Panel:                    Right Panel:
┌──────────────────────┐      ┌──────────────────────┐
│ 📋 Problem           │      │ 💡 Hints History     │
│ Description          │      │                      │
│                      │      │ 💭 No hints yet.     │
│ Given an array...    │      │ Request a hint when  │
└──────────────────────┘      │ you need help!       │
                              └──────────────────────┘
┌──────────────────────┐
│ 💻 Code Editor       │
│ [python]             │
│                      │
│ # Write your code    │
│                      │
└──────────────────────┘

┌──────────────────────┐
│ [💡 Request Hint]    │
│ □ 🤖 Auto-check      │
└──────────────────────┘

┌──────────────────────┐
│ 📊 Your Progress     │
│                      │
│ 🎯 Attempts: 0       │
│ ❌ Failed: 0         │
│ 💡 Hint Level: 1/5   │
└──────────────────────┘
```

✅ **Success Indicators:**
- Two-column layout
- Code editor with dark theme
- "Request Hint" button
- Progress tracker showing 0 attempts

---

## 💡 Step 10: Request First Hint

### Action:
1. Write some code in the editor
2. Click "💡 Request Hint"

### What You Should See:

**Loading State (5-10 seconds):**
```
┌──────────────────────┐
│ 💡 Hints History     │
│                      │
│      ⏳              │
│  Generating hint...  │
│                      │
└──────────────────────┘
```

**Success State:**
```
┌──────────────────────────────────────────┐
│ 💡 Hints History                         │
│                                          │
│ ┌────────────────────────────────────┐  │
│ │ [💡 conceptual] [Level 1]      #1  │  │
│ │                                    │  │
│ │ Consider using a hash map to       │  │
│ │ store the numbers you've seen...   │  │
│ │                                    │  │
│ │ Safety    ████████░░ 85%           │  │
│ │ Helpful   ███████░░░ 75%           │  │
│ │ Quality   ████████░░ 80%           │  │
│ └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
```

**Toast Notification:**
```
💡 Hint generated successfully!
```

✅ **Success Indicators:**
- Hint appears in the right panel
- Evaluation scores shown
- Progress tracker updates
- Toast notification appears

---

## 🔍 Step 11: Check Browser Console (F12)

### Expected Console Output:

```javascript
[HMR] Waiting for update signal from WDS...
React App is running in development mode
```

✅ **Success Indicators:**
- No red errors
- Only blue/gray informational messages

❌ **Error Example:**
```
Failed to fetch
POST http://127.0.0.1:8000/api/hints/request_hint/ net::ERR_CONNECTION_REFUSED
```
**Solution:** Backend server is not running. Start Django server.

---

## 🔍 Step 12: Check Network Tab (F12 → Network)

### When You Request a Hint:

You should see:
```
Name                    Status  Type    Size    Time
request_hint/           200     xhr     2.1 KB  8.5s
```

✅ **Success Indicators:**
- Status: 200 (green)
- Type: xhr or fetch
- Response time: 5-15 seconds

❌ **Error Examples:**

**Status 500:**
```
Internal Server Error
```
**Solution:** Check backend terminal for Python errors

**Status 0 (CORS):**
```
CORS policy: No 'Access-Control-Allow-Origin' header
```
**Solution:** Check Django CORS settings

---

## 📊 Step 13: Backend Terminal During Hint Request

### Expected Output:

```
[2025-01-28 10:35:00] INFO hints.views 🎯 Received hint request
[2025-01-28 10:35:00] INFO hints.views 📥 Request data: {
  "user_id": 123,
  "problem_id": 1,
  "user_code": "def twoSum(nums, target):\n    pass",
  "problem_data": {...}
}
[2025-01-28 10:35:00] INFO hints.views 📋 Request parameters:
[2025-01-28 10:35:00] INFO hints.views    - User ID: 123
[2025-01-28 10:35:00] INFO hints.views    - Problem ID: 1
[2025-01-28 10:35:00] INFO hints.rag_service 🎯 Generating RAG-enhanced hint...
[2025-01-28 10:35:05] INFO hints.hint_chain ✅ Hint generated successfully
[2025-01-28 10:35:05] INFO hints.views 🎉 Hint request completed successfully
[2025-01-28 10:35:05] INFO hints.views 📤 Sending response
"POST /api/hints/request_hint/ HTTP/1.1" 200 1234
```

✅ **Success Indicators:**
- Emoji logs showing progress
- "Hint request completed successfully"
- HTTP 200 status at the end

---

## ✅ Final Checklist

After completing all steps, you should have:

- [ ] Backend terminal showing Django server running
- [ ] Frontend terminal showing React compiled successfully
- [ ] Browser open at http://localhost:3000
- [ ] Problem form filled and submitted
- [ ] Code editor visible and functional
- [ ] At least one hint successfully generated
- [ ] Progress tracker showing updated stats
- [ ] No red errors in browser console
- [ ] Network requests showing 200 status

---

## 🎉 Success!

If you see all the above, congratulations! Your Hint Generation System is running perfectly!

### What's Next?

1. Try different problems
2. Enable auto-hint checking
3. Experiment with different code
4. Monitor the evaluation metrics
5. Check the Django admin panel at http://127.0.0.1:8000/admin/

---

## 📞 Still Having Issues?

Compare your output with the examples above:
- ✅ Green checkmarks = What you should see
- ❌ Red X = Common errors and solutions

Check:
1. Both terminals are running
2. No error messages in terminals
3. Browser console has no red errors
4. .env file has valid API keys
5. Internet connection is active (for API calls)

