
from fastapi import APIRouter, HTTPException
import json

from models import CandidateRequest, CareerToolsRequest,InterviewRequest
from services import ask_gemini

from database import (
    save_candidate,
    save_recommendation,
    get_candidate,
    get_recommendations,
    delete_candidate
)

router = APIRouter()


@router.post("/career-advice")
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


@router.post("/skill-gap")
def skill_gap(data: CareerToolsRequest):
    prompt = f"""
    Analyze these skills: {data.skills}
    Target role: {data.target_role}
    Identify existing skills, missing skills,
    priorities and practical improvements.
    """

    return {"skill_gap_analysis": ask_gemini(prompt)}


@router.post("/interview-questions")
def interview_questions(data: InterviewRequest):
    prompt = f"""
    Generate 10 important interview questions for a fresher applying for the role of {data.target_role}.

    Include:
    1. Basic technical questions
    2. Core concept questions
    3. Practical coding questions
    4. HR questions

    Provide clear and beginner-friendly questions.
    """

    result = ask_gemini(prompt)

    return {
        "interview_questions": result
    }

@router.post("/career-roadmap")
def career_roadmap(data: CareerToolsRequest):
    prompt = f"""
    Create a practical step-by-step learning roadmap for a beginner.

    Target Role: {data.target_role}
    Current Skills: {data.skills}

    Include:
    1. Skills to learn
    2. Learning order
    3. Practical projects
    4. Estimated timeline
    5. Career preparation tips
    """

    result = ask_gemini(prompt)

    return {
        "roadmap": result
    }


@router.get("/candidates")
def get_candidates():
    from database import get_connection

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


@router.get("/candidates/{candidate_id}")
def get_candidate_details(candidate_id: int):
    candidate = get_candidate(candidate_id)

    if candidate is None:
        raise HTTPException(status_code=404, detail="Candidate not found")

    return {
        "id": candidate[0],
        "name": candidate[1],
        "education": candidate[2],
        "skills": json.loads(candidate[3]),
        "target_role": candidate[4]
    }


@router.get("/recommendations/{candidate_id}")
def get_candidate_recommendations(candidate_id: int):
    if get_candidate(candidate_id) is None:
        raise HTTPException(status_code=404, detail="Candidate not found")

    recommendations = get_recommendations(candidate_id)

    return {
        "candidate_id": candidate_id,
        "total_recommendations": len(recommendations),
        "recommendations": [
            {"id": row[0], "recommendation": row[2]}
            for row in recommendations
        ]
    }


@router.delete("/candidates/{candidate_id}")
def remove_candidate(candidate_id: int):
    deleted = delete_candidate(candidate_id)

    if deleted == 0:
        raise HTTPException(status_code=404, detail="Candidate not found")

    return {
        "message": "Candidate deleted successfully",
        "candidate_id": candidate_id
    }
