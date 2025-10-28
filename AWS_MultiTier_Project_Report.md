
# 🎯 Adaptive Programming Learning Platform with AI-Powered Hints

Imagine a platform like **LeetCode/Codeforces + AI tutor** — where users solve coding problems, submit code, and receive **adaptive, personalized hints** instead of direct answers.

---

## 🚀 Product Overview

**Goal:** Build a full-stack web platform for programming learners, combining a powerful Django backend (AI hint engine) with a modern React frontend (interactive coding environment).

**Key Features:**
- Adaptive hint generation (RAG + LLM)
- User progress tracking and analytics
- Problem database with difficulty/topic filters
- In-browser code editor and submission
- Personalized learning insights

---

## 🔹 Backend (Django, PostgreSQL, LLMs)

**Responsibilities:**
- User management (progress, attempts, inactivity, hint history)
- Problem database (title, description, difficulty)
- Attempts evaluation (success/failure, error pattern classification)
- Hint generation pipeline (RAG + LLM integration)
- Hint quality evaluation (safety, helpfulness, pedagogical value)
- Progress tracking (stuck detection, hint levels, user improvement)
- REST APIs for frontend (code submission, hint request, progress fetch)

**Workflow:**
1. User submits code for a problem
2. Backend:
   - Evaluates code (success/failure, error pattern)
   - Updates user’s progress
   - Decides hint level/type
   - Generates personalized hint (RAG + LLM)
   - Evaluates hint quality
   - Stores results in DB
3. API responds with:
   - Hint (content, level, type)
   - Evaluation details (scores)
   - User progress stats

---

## 🔹 Frontend (React, TailwindCSS, Monaco Editor)

**Core Pages:**
1. **Home/Dashboard**
   - Welcome, quick stats, progress summary
2. **Problem Explorer**
   - List/filter problems by difficulty/topic
   - View problem details
3. **Code Editor Page**
   - Problem description (left), code editor (right)
   - Run/Submit buttons, console for I/O
   - **Hint Panel**: AI-generated hints, hint level progression
   - Request more hints (levels 1–5)
   - Track current hint level/type
4. **Hint History / Learning Tracker**
   - All hints received for a problem
   - Reflection on learning progression
5. **User Profile**
   - Streaks, progress, weak areas (logic, edge cases, syntax)
   - Learning stats (attempts, hints, solved problems)

---

## 🔹 Tech Stack

**Backend:**
- Django (REST API)
- PostgreSQL
- LLM Integration (OpenRouter/HuggingFace)
- RAG (TF-IDF + cosine + embeddings caching)

**Frontend:**
- React + TailwindCSS
- Monaco Editor (VS Code in-browser)
- Recharts/D3.js (analytics)
- Redux/React Query (state/API)
- JWT Auth (Django backend)

---

## 🔹 Example User Flow

1. User logs in → sees dashboard with progress
2. Chooses a problem (e.g., "Valid Parentheses")
3. Writes code in the editor → submits
4. Backend:
   - Checks correctness
   - Detects error patterns
   - Decides hint type & level
   - Generates hint (RAG + LLM)
   - Evaluates and returns hint
5. Frontend displays hint in side panel (level-appropriate)
6. User applies hint, resubmits code, continues learning
7. Profile updates with learning insights (e.g., “You struggle with edge cases, but your code quality is improving.”)

---

## 🔹 Elevator Pitch

This project is a **Django + React powered AI tutoring platform** for programming learners. Unlike traditional coding platforms that just say **“Wrong Answer”**, this system:

✅ **Understands user’s progress** (attempts, errors, inactivity)
✅ **Classifies mistakes** (logic errors, syntax errors, edge cases)
✅ **Generates adaptive hints** using RAG + LLMs
✅ **Balances guidance & independence** with 5 hint levels
✅ **Tracks user growth** over time with personalized insights

It’s like having a **personal AI coding mentor** built right into your coding platform. 💡

---

## 🔹 Next Steps / Implementation Plan

1. Finalize backend API endpoints (hint request, progress, problems)
2. Scaffold React frontend (pages, routing, auth)
3. Integrate Monaco Editor and API calls
4. Build hint panel and learning tracker
5. Polish UI/UX and analytics
6. Test end-to-end user flow

---

## 🔹 References

- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [OpenRouter](https://openrouter.ai/)
- [TailwindCSS](https://tailwindcss.com/)
- [LeetCode](https://leetcode.com/)
- [Codeforces](https://codeforces.com/)

---

> _This document is your product blueprint. Use it for team planning, pitching, and as a guide for building your full-stack adaptive learning platform._
