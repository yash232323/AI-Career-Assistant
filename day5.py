from day3 import Candidate, CareerAssistant
from google import genai
from dotenv import load_dotenv

load_dotenv()

client = genai.Client()

name = input("Enter your name: ")
education = input("Enter your education: ")
skills = input("Enter your skills separated by commas: ")
experience = input("Enter your experience: ")

skill_list = [skill.strip() for skill in skills.split(",")]

candidate = Candidate(name, education, skill_list, experience)

candidate.show_profile()

prompt = f"""
You are an AI Career Assistant.

Analyze this candidate's profile:

Name: {name}
Education: {education}
Skills: {skill_list}

Please provide:

1. Three suitable career roles.
2. Why these roles are suitable.
3. Missing skills the candidate should learn.
4. A beginner-friendly learning roadmap.
"""

response = client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents=prompt
)

print("\n===== AI CAREER RECOMMENDATION =====")
print(response.text)