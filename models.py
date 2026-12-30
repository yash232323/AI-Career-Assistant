
from pydantic import BaseModel, Field, field_validator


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


class InterviewRequest(BaseModel):
    target_role: str = Field(min_length=2)

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    history: list[dict] = Field(default_factory=list)
    session_id: int | None = None