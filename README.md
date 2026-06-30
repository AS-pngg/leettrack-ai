# 🚀 LeetTrack AI

An AI-powered LeetCode interview preparation platform that analyzes your coding profile, identifies weak topics, and generates a personalized learning roadmap using Google's Gemini AI.

Instead of solving random problems, **LeetTrack AI** helps you focus on **what matters most** by recommending targeted topics and LeetCode questions based on your actual progress.

---

## ✨ Features

* 🔍 Analyze any public LeetCode profile
* 📊 Visualize solved problems and topic distribution
* 🤖 AI-generated personalized learning roadmap
* 🎯 Topic-focused learning modules
* ✅ Progress tracking with interactive checklists
* 🔄 Sync completed LeetCode problems automatically
* 📈 Interview Readiness Score
* 💾 Persistent sessions (resume where you left off)
* 🚀 Generate the next learning module after completing the current one

---

## 🛠 Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS

### Backend

* Node.js
* Express.js

### AI

* Google Gemini API

### APIs

* LeetCode GraphQL API

### Storage

* Local Storage
* Session Persistence

---

## 📂 Project Structure

```text
leettrack-ai/
│
├── backend/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/AS-pngg/leettrack-ai.git
cd leettrack-ai
```

### Install Backend

```bash
cd backend
npm install
```

### Install Frontend

```bash
cd ../frontend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the `backend` folder.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

> **Important:** Never commit your `.env` file.

---

## ▶️ Running the Project

### Start Backend

```bash
cd backend
npm run dev
```

Runs on:

```
http://localhost:5000
```

### Start Frontend

```bash
cd frontend
npm run dev
```

Runs on:

```
http://localhost:5173
```

---

##  How It Works

```text
LeetCode Username
        │
        ▼
Fetch LeetCode Profile
        │
        ▼
Analyze Solved Problems
        │
        ▼
Identify Weak Topics
        │
        ▼
Generate AI Learning Roadmap
        │
        ▼
Track Progress
        │
        ▼
Sync Completed Problems
        │
        ▼
Generate Next Learning Module
```

---

## 🚀 Current Features

* [x] LeetCode Profile Analysis
* [x] Topic Analysis
* [x] AI Roadmap Generation
* [x] Recommended Questions
* [x] Progress Tracking
* [x] Session Persistence
* [x] Auto Sync with LeetCode
* [x] Next Focus Generation

---

## 🎯 Future Improvements

* Company-specific interview preparation
* Daily learning reminders
* Contest performance analysis
* AI interview chatbot
* Difficulty prediction
* Multi-user accounts
* Cloud synchronization
* Mobile responsive improvements

---

## 👨‍💻 Author

**Ananya Singh**

GitHub: https://github.com/AS-pngg

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub. It helps others discover the project and motivates future improvements.
