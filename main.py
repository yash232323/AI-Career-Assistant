
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import create_tables
from routers.career import router as career_router

app = FastAPI(
    title="AI Career Assistant",
    description="AI-powered career guidance API",
    version="1.0.0"
)

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    create_tables()

@app.get("/")
def home():
    return {
        "message": "Welcome to AI Career Assistant!",
        "status": "Running successfully"
    }

# Register career API routes
app.include_router(career_router)
