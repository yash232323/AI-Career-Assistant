import sqlite3
import json
from database import (
    create_tables,
    save_candidate,
    save_recommendation,
    get_connection,
    get_candidate,
    get_recommendations,
    delete_candidate
)
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from google import genai
from dotenv import load_dotenv
from pydantic import BaseModel, Field
from pydantic import BaseModel, Field, field_validator
from database import (
    create_tables,
    save_candidate,
    save_recommendation
)

load_dotenv()

client = genai.Client()

app = FastAPI()
@app.on_event("startup")
def startup_event():
    create_tables()

MODEL_NAME = "gemini-3.5-flash-lite"


# Request models
class CandidateRequest(BaseModel):
    name: str = Field(min_length=2)
    education: str = Field(min_length=2)
    skills: list[str] = Field(min_length=1)
    target_role: str = Field(min_length=2)


class CareerToolsRequest(BaseModel):
    skills: list[str] = Field(min_length=1)
    target_role: str = Field(min_length=2)

    @field_validator("skills")
    @classmethod
    def validate_skills(cls, skills):
        cleaned_skills = [skill.strip() for skill in skills]

        if any(not skill for skill in cleaned_skills):
            raise ValueError("Skills cannot be empty")

        return cleaned_skills


# Reusable Gemini function
def ask_gemini(prompt):

    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt
        )

        return response.text

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="AI service is temporarily unavailable."
        )


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to AI Career Assistant!",
        "status": "Running successfully"
    }


# 1. Career recommendations

@app.post("/career-advice")
def career_advice(candidate: CandidateRequest):

    prompt = f"""
    Analyze this candidate's career profile.

    Name: {candidate.name}
    Education: {candidate.education}
    Skills: {candidate.skills}
    Target Role: {candidate.target_role}

    Provide suitable career recommendations,
    missing skills, and a learning roadmap.
    """

    result = ask_gemini(prompt)

    candidate_id = save_candidate(
        candidate.name,
        candidate.education,
        candidate.skills,
        candidate.target_role
    )

    save_recommendation(candidate_id, result)

    return {
        "candidate_id": candidate_id,
        "candidate": candidate.name,
        "target_role": candidate.target_role,
        "ai_recommendation": result,
        "database_status": "Saved successfully"
    }


# 2. Skill gap analysis
@app.post("/skill-gap")
def skill_gap(data: CareerToolsRequest):

    prompt = f"""
    Analyze the skills of a candidate.

    Current Skills: {data.skills}
    Target Role: {data.target_role}

    Identify:
    1. Existing relevant skills.
    2. Missing skills.
    3. Skills to prioritize.
    4. Practical ways to improve.
    """

    result = ask_gemini(prompt)

    return {"skill_gap_analysis": result}


# 3. Interview questions
@app.post("/interview-questions")
def interview_questions(data: CareerToolsRequest):

    prompt = f"""
    Generate 10 beginner-level interview questions
    for a fresher applying for {data.target_role}.

    Candidate Skills: {data.skills}

    Include:
    1. Five technical questions.
    2. Three practical questions.
    3. Two HR questions.
    """

    result = ask_gemini(prompt)

    return {"interview_questions": result}


# 4. Career roadmap
@app.post("/career-roadmap")
def career_roadmap(data: CareerToolsRequest):

    prompt = f"""
    Create a 30-day learning roadmap for becoming
    a {data.target_role}.

    Current Skills: {data.skills}

    Divide the roadmap into four weeks.
    Include practical exercises and mini projects.
    """

    result = ask_gemini(prompt)

    return {"career_roadmap": result}



@app.get("/candidates")
def get_candidates():

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("SELECT * FROM candidates")

    rows = cursor.fetchall()

    connection.close()

    candidates = []

    for row in rows:
        candidates.append({
            "id": row[0],
            "name": row[1],
            "education": row[2],
            "skills": json.loads(row[3]),
            "target_role": row[4]
        })

    return {
        "total_candidates": len(candidates),
        "candidates": candidates
    }



@app.get("/candidates/{candidate_id}")
def get_candidate_details(candidate_id: int):

    candidate = get_candidate(candidate_id)

    if candidate is None:
        raise HTTPException(
            status_code=404,
            detail="Candidate not found"
        )

    return {
        "id": candidate[0],
        "name": candidate[1],
        "education": candidate[2],
        "skills": json.loads(candidate[3]),
        "target_role": candidate[4]
    }



@app.get("/recommendations/{candidate_id}")
def get_candidate_recommendations(candidate_id: int):

    candidate = get_candidate(candidate_id)

    if candidate is None:
        raise HTTPException(
            status_code=404,
            detail="Candidate not found"
        )

    recommendations = get_recommendations(candidate_id)

    return {
        "candidate_id": candidate_id,
        "total_recommendations": len(recommendations),
        "recommendations": [
            {
                "id": row[0],
                "recommendation": row[2]
            }
            for row in recommendations
        ]
    }



@app.delete("/candidates/{candidate_id}")
def remove_candidate(candidate_id: int):

    deleted = delete_candidate(candidate_id)

    if deleted == 0:
        raise HTTPException(
            status_code=404,
            detail="Candidate not found"
        )

    return {
        "message": "Candidate deleted successfully",
        "candidate_id": candidate_id
    }
