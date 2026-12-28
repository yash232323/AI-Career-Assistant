# Task 1 – Candidate Information
print("--- Task 1: Candidate Information ---")
candidate_name = "Aarav Patel"
age = 24
education = "B.Tech in Computer Science"
skills = ["Python", "SQL", "Machine Learning", "Data Analysis", "Git"]
experience_years = 1

print(f"Name: {candidate_name}")
print(f"Age: {age}")
print(f"Education: {education}")
print(f"Skills: {skills}")
print(f"Experience (years): {experience_years}")

# Task 2 – Experience Checker
print("\n--- Task 2: Experience Checker ---")
user_experience = float(input("Enter your years of experience: "))

if user_experience == 0:
    print("Fresher")
else:
    print("Experienced Candidate")

# Task 3 – Skill Finder
print("\n--- Task 3: Skill Finder ---")
five_skills = ["Python", "Deep Learning", "NLP", "PyTorch", "Docker"]

for skill in five_skills:
    print(f"- {skill}")

# Task 4 – Function
print("\n--- Task 4: Function ---")


def career_goal():
    print("My goal is to become an AI Engineer.")


career_goal()
