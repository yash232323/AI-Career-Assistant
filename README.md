# CareerAI – AI Career Assistant

An AI-powered career guidance application that helps students and freshers explore career opportunities, identify skill gaps, prepare for interviews, and create personalized learning roadmaps.

## Features

- **Career Recommendation:** Get AI-powered career guidance based on education and current skills.
- **Skill Gap Analysis:** Identify skills required for your target career.
- **Interview Preparation:** Generate role-specific interview questions.
- **Career Roadmap:** Receive a step-by-step learning plan.
- **Candidate Management:** Save, retrieve, and delete candidate records using SQLite.

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Lucide React

**Backend**
- Python
- FastAPI
- Google Gemini API
- Pydantic

**Database**
- SQLite

## Project Structure

```text
AI Agent/
├── frontend/
│   ├── src/
│   └── package.json
├── routers/
│   └── career.py
├── main.py
├── models.py
├── services.py
├── database.py
├── .env
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AI-Agent
```

### 2. Set up the Python backend

```bash
pip install fastapi uvicorn google-genai python-dotenv
```

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
python -m uvicorn main:app --reload
```

Backend URL: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### 3. Set up the React frontend

Open another terminal:

```bash
cd frontend
npm install
npm install lucide-react
npm run dev
```

Frontend URL: `http://localhost:5173`

## Learning Outcomes

- Python programming and Object-Oriented Programming
- Integrating Gemini AI into applications
- Building REST APIs with FastAPI
- React frontend development
- Connecting frontend and backend
- SQLite database operations and CRUD
- API validation and error handling
- Building a full-stack AI application

## Author

Developed as a hands-on AI Engineering portfolio project.

**Technologies:** Python | React | FastAPI | Gemini AI | SQLite