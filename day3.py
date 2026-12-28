class Candidate:
    def __init__(self, name, education, skills, experience):
        self.name = name
        self.education = education
        self.skills = skills
        self.experience = experience

    def show_profile(self):
        print("\n--- Candidate Profile ---")
        print("Name:", self.name)
        print("Education:", self.education)
        print("Skills:", self.skills)
        print("Experience:", self.experience)


class CareerAssistant:
    def recommend_role(self, skills):
        if "Python" in skills and "Machine Learning" in skills:
            return "AI Engineer"
        elif "SQL" in skills and "Data Analysis" in skills:
            return "Data Analyst"
        elif "Java" in skills:
            return "Java Developer"
        else:
            return "Software Developer"


candidate = Candidate(
    "Aarav",
    "B.Tech Computer Science",
    ["Python", "Machine Learning", "SQL"],
    0,
)

assistant = CareerAssistant()

candidate.show_profile()

role = assistant.recommend_role(candidate.skills)

print("\nRecommended Career:", role)
