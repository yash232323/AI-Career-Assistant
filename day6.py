from google import genai
from dotenv import load_dotenv

load_dotenv()

client = genai.Client()

model_name = "gemini-3.5-flash-lite"

def skill_gap_analysis(skills, target_role):

    prompt = f"""
    I want to become a {target_role}.

    My current skills are: {skills}

    Analyze my skills and provide:
    1. Skills I already have.
    2. Important missing skills.
    3. Which skills I should learn first.
    """

    response = client.models.generate_content(
        model=model_name,
        contents=prompt
    )

    print("\n===== SKILL GAP ANALYSIS =====")
    print(response.text)


def generate_roadmap(target_role):

    prompt = f"""
    Create a 30-day beginner-friendly learning roadmap
    for becoming a {target_role}.

    Divide it into four weeks.
    Include practical projects and daily learning goals.
    """

    response = client.models.generate_content(
        model=model_name,
        contents=prompt
    )

    print("\n===== CAREER ROADMAP =====")
    print(response.text)


 
def generate_roadmap(target_role):

    prompt = f"""
    Create a 30-day beginner-friendly learning roadmap
    for becoming a {target_role}.

    Divide it into four weeks.
    Include practical projects and daily learning goals.
    """

    response = client.models.generate_content(
        model=model_name,
        contents=prompt
    )

    print("\n===== CAREER ROADMAP =====")
    print(response.text)

    print("===== AI CAREER ASSISTANT =====")

skills = input("Enter your current skills: ")

target_role = input("Enter your target career role: ")


print("\nChoose an option:")
print("1. Skill Gap Analysis")
print("2. Interview Questions")
print("3. Career Roadmap")

choice = input("Enter your choice: ")

if choice == "1":
    skill_gap_analysis(skills, target_role)

elif choice == "2":
    generate_interview_questions(target_role)

elif choice == "3":
    generate_roadmap(target_role)

else:
    print("Invalid choice!")