# Hint Generation System - Frontend

A modern React-based frontend for the AI-Powered Hint Generation System. This application provides an intuitive interface for students to solve coding problems with intelligent, context-aware hints.

## 🚀 Features

- **Interactive Code Editor**: Monaco Editor integration for a VS Code-like coding experience
- **Real-time Hint Generation**: Request hints based on your current code and progress
- **Progress Tracking**: Monitor your attempts, failures, and hint levels
- **Evaluation Metrics**: View detailed metrics for each hint (safety, helpfulness, quality, etc.)
- **Auto-Hint Detection**: Automatically check if you're stuck and suggest hints
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── CodeEditor.jsx      # Monaco code editor component
│   │   ├── CodeEditor.css
│   │   ├── HintDisplay.jsx     # Display hints history
│   │   ├── HintDisplay.css
│   │   ├── ProblemForm.jsx     # Problem setup form
│   │   ├── ProblemForm.css
│   │   ├── ProgressTracker.jsx # User progress tracking
│   │   ├── ProgressTracker.css
│   │   ├── EvaluationMetrics.jsx # Hint evaluation metrics
│   │   └── EvaluationMetrics.css
│   ├── services/
│   │   └── api.js              # API service for backend communication
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Main application styles
│   ├── index.js                # React entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 🛠️ Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on `http://127.0.0.1:8000`

### Steps

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser**:
   The app will automatically open at `http://localhost:3000`

## 🎯 Usage

### 1. Setup Problem

- Enter your **User ID** (any number to identify you)
- Enter a **Problem ID** (unique identifier for the problem)
- Fill in the **Problem Title** (e.g., "Two Sum")
- Select the **Difficulty** level
- Provide a detailed **Problem Description**
- Click **Start Coding**

### 2. Write Code

- Use the Monaco code editor to write your solution
- The editor supports syntax highlighting and auto-completion
- Default language is Python (can be customized)

### 3. Request Hints

- Click the **💡 Request Hint** button when you need help
- The system analyzes your code and progress
- Receives an intelligent, context-aware hint
- View hint evaluation metrics

### 4. Auto-Hint Detection (Optional)

- Enable **🤖 Auto-check for hints** toggle
- System automatically checks every 30 seconds
- Triggers hints if you're stuck (3+ failed attempts + 5+ min inactivity)

### 5. Track Progress

- Monitor your attempts and failures
- See your current hint level (1-5)
- View your status (On Track, Struggling, Stuck)

## 🔌 API Integration

The frontend communicates with the Django backend through the following endpoints:

### Request Hint
```javascript
POST /api/hints/request_hint/
{
  "user_id": 123,
  "problem_id": 1,
  "user_code": "def solution()...",
  "problem_data": {
    "title": "Two Sum",
    "description": "...",
    "difficulty": "medium"
  }
}
```

### Check Auto-Trigger
```javascript
POST /api/hints/check_auto_trigger/
{
  "user_id": 123,
  "problem_id": 1,
  "user_code": "def solution()..."
}
```

## 🎨 Components Overview

### CodeEditor
- Monaco Editor integration
- Syntax highlighting for Python
- Line numbers and auto-formatting
- Dark theme

### HintDisplay
- Shows all received hints in chronological order
- Color-coded by hint type (conceptual, approach, implementation, debug)
- Displays hint level (1-5)
- Shows evaluation scores for each hint

### ProblemForm
- Initial setup form for problem details
- Validates required fields
- Stores problem data for the session

### ProgressTracker
- Real-time progress monitoring
- Displays attempts, failures, and hint level
- Status indicator (On Track, Struggling, Stuck)
- Time since last attempt

### EvaluationMetrics
- Circular progress chart for overall score
- Individual metrics with progress bars
- 5 key metrics: Safety, Helpfulness, Quality, Progress Alignment, Pedagogical Value

## 🔧 Configuration

### API Base URL
Update the API base URL in `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://127.0.0.1:8000/api';
```

### Auto-Check Interval
Modify the interval in `src/App.jsx`:
```javascript
const interval = setInterval(async () => {
  // Auto-check logic
}, 30000); // 30 seconds
```

## 🎨 Customization

### Themes
- Modify gradient colors in `src/index.css` and `src/App.css`
- Change component colors in individual CSS files

### Editor Language
Update the language prop in `App.jsx`:
```javascript
<CodeEditor code={code} onChange={setCode} language="javascript" />
```

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## 🐛 Troubleshooting

### CORS Issues
Ensure the Django backend has CORS enabled for `http://localhost:3000`:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

### API Connection Failed
- Verify the backend server is running on `http://127.0.0.1:8000`
- Check the API base URL in `src/services/api.js`
- Inspect browser console for error messages

### Monaco Editor Not Loading
- Clear browser cache
- Reinstall dependencies: `npm install`
- Check for console errors

## 📝 License

This project is part of the Hint Generation System.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📧 Support

For issues or questions, please open an issue in the repository.

