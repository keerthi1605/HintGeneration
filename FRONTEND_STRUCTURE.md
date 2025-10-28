# React Frontend Structure for Hint Generation System

## 📁 Complete Folder Structure

```
frontend/
├── public/
│   └── index.html                      # HTML template
│
├── src/
│   ├── components/                     # React components
│   │   ├── CodeEditor.jsx              # Monaco code editor
│   │   ├── CodeEditor.css
│   │   ├── HintDisplay.jsx             # Hints history display
│   │   ├── HintDisplay.css
│   │   ├── ProblemForm.jsx             # Problem setup form
│   │   ├── ProblemForm.css
│   │   ├── ProgressTracker.jsx         # Progress monitoring
│   │   ├── ProgressTracker.css
│   │   ├── EvaluationMetrics.jsx       # Hint evaluation metrics
│   │   └── EvaluationMetrics.css
│   │
│   ├── services/
│   │   └── api.js                      # API service layer
│   │
│   ├── App.jsx                         # Main app component
│   ├── App.css                         # Main app styles
│   ├── index.js                        # React entry point
│   └── index.css                       # Global styles
│
├── package.json                        # Dependencies & scripts
├── README.md                           # Full documentation
└── SETUP_GUIDE.md                      # Quick setup guide
```

## 🎨 Component Breakdown

### 1. **ProblemForm.jsx** (Problem Setup)
**Purpose**: Initial form to set up the coding problem
**Features**:
- User ID input
- Problem ID input
- Problem title and description
- Difficulty selection (Easy/Medium/Hard)
- Form validation

**Props**:
- `onProblemSubmit`: Callback when form is submitted
- `userId`: Current user ID
- `setUserId`: Function to update user ID

---

### 2. **CodeEditor.jsx** (Code Editor)
**Purpose**: Monaco-based code editor for writing solutions
**Features**:
- Syntax highlighting
- Line numbers
- Dark theme
- Auto-completion
- VS Code-like experience

**Props**:
- `code`: Current code content
- `onChange`: Callback when code changes
- `language`: Programming language (default: Python)

---

### 3. **HintDisplay.jsx** (Hints History)
**Purpose**: Display all received hints with evaluations
**Features**:
- Chronological hint list
- Color-coded hint types (conceptual, approach, implementation, debug)
- Hint level badges (1-5)
- Evaluation scores (safety, helpfulness, quality)
- Loading state
- Empty state

**Props**:
- `hints`: Array of hint objects
- `loading`: Boolean for loading state

---

### 4. **ProgressTracker.jsx** (Progress Monitoring)
**Purpose**: Track user's progress on the problem
**Features**:
- Attempts count
- Failed attempts count
- Current hint level
- Status indicator (On Track/Struggling/Stuck)
- Progress bar
- Time since last attempt

**Props**:
- `userProgress`: Progress object from API
- `problemData`: Current problem information

---

### 5. **EvaluationMetrics.jsx** (Hint Evaluation)
**Purpose**: Display detailed evaluation metrics for hints
**Features**:
- Circular overall score chart
- 5 individual metrics with progress bars:
  - Safety Score (how much solution is revealed)
  - Helpfulness Score
  - Quality Score
  - Progress Alignment Score
  - Pedagogical Value Score

**Props**:
- `evaluation`: Evaluation object from API

---

### 6. **App.jsx** (Main Application)
**Purpose**: Main container orchestrating all components
**Features**:
- State management for entire app
- API integration
- Auto-hint checking (every 30 seconds)
- Toast notifications
- Responsive layout
- Reset functionality

**State Variables**:
- `userId`: Current user ID
- `problemData`: Current problem details
- `code`: User's code
- `hints`: Array of received hints
- `userProgress`: User's progress data
- `latestEvaluation`: Latest hint evaluation
- `loading`: Loading state
- `autoCheckEnabled`: Auto-check toggle

---

## 🔌 API Service (api.js)

### Functions:

#### `requestHint(data)`
Request a new hint from the backend
```javascript
{
  user_id: number,
  problem_id: number,
  user_code: string,
  problem_data: {
    title: string,
    description: string,
    difficulty: string
  }
}
```

#### `checkAutoTrigger(data)`
Check if auto-hint should be triggered
```javascript
{
  user_id: number,
  problem_id: number,
  user_code: string
}
```

---

## 🎯 User Flow

```
1. User opens app
   ↓
2. Fills out ProblemForm
   ↓
3. Clicks "Start Coding"
   ↓
4. Writes code in CodeEditor
   ↓
5. Clicks "Request Hint" OR Auto-check triggers
   ↓
6. API call to backend
   ↓
7. Hint displayed in HintDisplay
   ↓
8. Progress updated in ProgressTracker
   ↓
9. Metrics shown in EvaluationMetrics
   ↓
10. User continues coding with hint
```

---

## 🎨 Design Features

### Color Scheme
- **Primary Gradient**: Purple to Blue (`#667eea` → `#764ba2`)
- **Success**: Green (`#27ae60`)
- **Warning**: Orange (`#f39c12`)
- **Danger**: Red (`#e74c3c`)
- **Info**: Blue (`#3498db`)

### Hint Type Colors
- **Conceptual**: Blue (`#3498db`)
- **Approach**: Purple (`#9b59b6`)
- **Implementation**: Orange (`#e67e22`)
- **Debug**: Red (`#e74c3c`)

### Difficulty Colors
- **Easy**: Green (`#27ae60`)
- **Medium**: Orange (`#f39c12`)
- **Hard**: Red (`#e74c3c`)

---

## 📱 Responsive Design

- **Desktop** (>1024px): Two-column layout
- **Tablet** (768px-1024px): Single column
- **Mobile** (<768px): Stacked layout with adjusted spacing

---

## 🔧 Key Technologies

1. **React 18.2.0**: UI framework
2. **Monaco Editor**: Code editor (VS Code engine)
3. **Axios**: HTTP client for API calls
4. **React Toastify**: Toast notifications
5. **CSS3**: Modern styling with gradients and animations

---

## 📊 Data Flow

```
User Input → App State → API Service → Django Backend
                ↓
         Components Update
                ↓
         UI Re-renders
```

---

## 🚀 Installation Commands

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

---

## 🔗 Backend Integration

The frontend expects the Django backend to be running at:
- **URL**: `http://127.0.0.1:8000/api`
- **Endpoints**:
  - `POST /hints/request_hint/`
  - `POST /hints/check_auto_trigger/`

Make sure CORS is enabled in Django settings:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

---

## ✨ Special Features

1. **Auto-Hint Detection**: Automatically checks if user is stuck every 30 seconds
2. **Real-time Progress**: Updates progress after each hint request
3. **Hint History**: Keeps track of all hints received during session
4. **Evaluation Metrics**: Shows detailed quality metrics for each hint
5. **Toast Notifications**: User-friendly feedback for all actions
6. **Monaco Editor**: Professional code editing experience
7. **Responsive Design**: Works on all devices

---

## 🎓 Usage Example

```javascript
// Example hint request
{
  user_id: 123,
  problem_id: 1,
  user_code: "def twoSum(nums, target):\n    # Your code here",
  problem_data: {
    title: "Two Sum",
    description: "Given an array...",
    difficulty: "easy"
  }
}

// Example response
{
  hint: {
    id: 1,
    content: "Consider using a hash map...",
    level: 2,
    type: "approach"
  },
  evaluation: {
    safety_score: 0.95,
    helpfulness_score: 0.85,
    quality_score: 0.90,
    progress_alignment_score: 0.88,
    pedagogical_value_score: 0.92
  },
  user_progress: {
    attempts_count: 3,
    failed_attempts_count: 1,
    current_hint_level: 2,
    is_stuck: false
  }
}
```

---

This frontend provides a complete, production-ready interface for the Hint Generation System! 🎉

