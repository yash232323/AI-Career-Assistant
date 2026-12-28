# Task 1, 2 & 4: Person class and Candidate class (Inheritance)
print("--- Tasks 1, 2 & 4: Classes, Methods & Inheritance ---")


class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def introduce(self):
        print(f"Hi, I am {self.name} and I am {self.age} years old.")


# Candidate inherits from Person
class Candidate(Person):
    def __init__(self, name, age, education, skills):
        # Call the parent class (Person) constructor
        super().__init__(name, age)
        self.education = education
        self.skills = skills

    def show_details(self):
        print(f"Name: {self.name}")
        print(f"Age: {self.age}")
        print(f"Education: {self.education}")
        print(f"Skills: {self.skills}")

    # Task 2: Method to print skills using a loop
    def show_skills(self):
        print(f"{self.name}'s Skills:")
        for skill in self.skills:
            print(f"- {skill}")


# Create two Candidate objects
candidate1 = Candidate(
    name="Aarav Patel",
    age=24,
    education="B.Tech in Computer Science",
    skills=["Python", "SQL", "Machine Learning"],
)

candidate2 = Candidate(
    name="Priya Sharma",
    age=26,
    education="M.Sc in Data Science",
    skills=["Python", "Deep Learning", "PyTorch", "NLP"],
)

# Print details & demonstrate show_skills()
candidate1.introduce()  # Inherited from Person
candidate1.show_details()
candidate1.show_skills()

print()

candidate2.introduce()  # Inherited from Person
candidate2.show_details()
candidate2.show_skills()

# Task 3: CareerAssistant class
print("\n--- Task 3: CareerAssistant ---")


class CareerAssistant:
    def recommend_role(self, candidate):
        print(
            f"Based on {candidate.name}'s profile, I recommend the AI Engineer role."
        )


assistant = CareerAssistant()
assistant.recommend_role(candidate1)
assistant.recommend_role(candidate2)

