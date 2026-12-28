
import { useState } from "react";
import {
  Brain,
  BriefcaseBusiness,
  GraduationCap,
  Target,
  MessageSquare,
  Map,
  ArrowRight,
  Sparkles
} from "lucide-react";

import "./App.css";
const API_URL = "http://127.0.0.1:8000";

function App() {
  const [formData, setFormData] = useState({
  name: "",
  education: "",
  skills: "",
  target_role: ""
});

const [recommendation, setRecommendation] = useState("");

const [loading, setLoading] = useState(false);

const [error, setError] = useState("");
const [skillData, setSkillData] = useState({
  skills: "",
  target_role: ""
});

const [skillAnalysis, setSkillAnalysis] = useState("");

const [skillLoading, setSkillLoading] = useState(false);

const [skillError, setSkillError] = useState("");
const [interviewRole, setInterviewRole] = useState("");
const [interviewQuestions, setInterviewQuestions] = useState("");
const [interviewLoading, setInterviewLoading] = useState(false);
const [interviewError, setInterviewError] = useState("");
const [roadmapRole, setRoadmapRole] = useState("");
const [roadmap, setRoadmap] = useState("");
const [roadmapLoading, setRoadmapLoading] = useState(false);
const [roadmapError, setRoadmapError] = useState("");

const handleSubmit = async (event) => {
  event.preventDefault();

  setLoading(true);
  setError("");
  setRecommendation("");

  try {
    const response = await fetch(`${API_URL}/career-advice`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: formData.name,
        education: formData.education,
        skills: formData.skills.split(",").map(skill => skill.trim()),
        target_role: formData.target_role
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Something went wrong");
    }

    setRecommendation(data.ai_recommendation);

  } catch (error) {
    console.error(error);
    setError(error.message || "Unable to connect to the backend.");

  } finally {
    setLoading(false);
  }
};
const handleSkillSubmit = async (event) => {
  event.preventDefault();

  setSkillLoading(true);
  setSkillError("");
  setSkillAnalysis("");

  try {
    const response = await fetch(`${API_URL}/skill-gap`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        skills: skillData.skills.split(",").map(skill => skill.trim()),
        target_role: skillData.target_role
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Something went wrong");
    }

    setSkillAnalysis(data.skill_gap_analysis);
  } catch (error) {
    console.error(error);
    setSkillError(error.message || "Unable to connect to backend.");
  } finally {
    setSkillLoading(false);
  }
};
const handleInterviewSubmit = async (event) => {
  event.preventDefault();

  setInterviewLoading(true);
  setInterviewError("");
  setInterviewQuestions("");

  try {
    const response = await fetch(`${API_URL}/interview-questions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        target_role: interviewRole
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Something went wrong");
    }

    setInterviewQuestions(data.interview_questions);
  } catch (error) {
    setInterviewError(error.message || "Unable to connect to backend.");
  } finally {
    setInterviewLoading(false);
  }
};
const handleRoadmapSubmit = async (event) => {
  event.preventDefault();

  setRoadmapLoading(true);
  setRoadmapError("");
  setRoadmap("");

  try {
    const response = await fetch(`${API_URL}/career-roadmap`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        skills: ["Beginner"],
        target_role: roadmapRole
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Something went wrong");
    }

    setRoadmap(data.roadmap);
  } catch (error) {
    setRoadmapError(error.message || "Unable to connect to backend.");
  } finally {
    setRoadmapLoading(false);
  }
};

  async function testBackend() {
  try {
    const response = await fetch(`${API_URL}/`);
    const data = await response.json();

    alert(data.message);
  } catch (error) {
    alert("Backend connection failed!");
    console.error(error);
  }
}
  const features = [
    {
      icon: Target,
      title: "Career Recommendations",
      description: "Discover suitable career paths based on your skills and education."
    },
    {
      icon: Brain,
      title: "Skill Gap Analysis",
      description: "Identify missing skills and understand what you need to learn."
    },
    {
      icon: MessageSquare,
      title: "Interview Preparation",
      description: "Generate interview questions for your target job role."
    },
    {
      icon: Map,
      title: "Learning Roadmap",
      description: "Get a structured learning plan to achieve your career goals."
    }
  ];

  return (
    <div className="app">
  <nav className="navbar">
  <div className="logo">
    <Brain size={28} />
    <span>CareerAI</span>
  </div>

  <div className="nav-links">
    <a href="#home">Home</a>
    <a href="#career-form">Career Advisor</a>
    <a href="#skill-gap">Skill Analyzer</a>
    <a href="#interview">Interview Prep</a>
    <a href="#roadmap">Roadmap</a>
    <a href="#about">About</a>
  </div>

  <a href="#career-form" className="nav-button">
    Get Started <ArrowRight size={16} />
  </a>
</nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="tagline">
              <Sparkles size={16} />
              Your AI-powered career companion
            </div>

            <h1>
              Build Your Future
              <br />
              With <span>Artificial Intelligence</span>
            </h1>

            <p>
              Get personalized career recommendations, analyze your
              skills, prepare for interviews, and create your learning
              roadmap with AI.
            </p>

          <button onClick={testBackend} className="primary-button">
  Test Backend Connection <ArrowRight size={18} />
</button>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <GraduationCap size={55} />
              <h2>Your Career Journey</h2>
              <p>Learn. Improve. Achieve.</p>
              <div className="visual-line"></div>
              <div className="visual-status">
                <Sparkles size={17} />
                AI Career Guidance
              </div>
            </div>
          </div>
        </section>


<section className="career-form-section" id="career-form">
  <div className="section-heading">
    <span>PERSONALIZED AI GUIDANCE</span>
    <h2>Tell Us About Yourself</h2>
    <p>Enter your details to get personalized career recommendations.</p>
  </div>

  <form className="career-form" onSubmit={handleSubmit}>
    <div className="form-group">
      <label>Full Name</label>
      <input
        type="text"
        placeholder="Enter your name"
        value={formData.name}
        onChange={(event) =>
          setFormData({ ...formData, name: event.target.value })
        }
        required
      />
    </div>

    <div className="form-group">
      <label>Education</label>
      <input
        type="text"
        placeholder="Example: B.Tech Computer Science"
        value={formData.education}
        onChange={(event) =>
          setFormData({ ...formData, education: event.target.value })
        }
        required
      />
    </div>

    <div className="form-group">
      <label>Skills</label>
      <input
        type="text"
        placeholder="Example: Python, Java, SQL"
        value={formData.skills}
        onChange={(event) =>
          setFormData({ ...formData, skills: event.target.value })
        }
        required
      />
      <small>Separate multiple skills using commas.</small>
    </div>

    <div className="form-group">
      <label>Target Career Role</label>
      <input
        type="text"
        placeholder="Example: AI Engineer"
        value={formData.target_role}
        onChange={(event) =>
          setFormData({ ...formData, target_role: event.target.value })
        }
        required
      />
    </div>

  <button
  type="submit"
  className="primary-button"
  disabled={loading}
>
  {loading ? "Generating Recommendation..." : "Get AI Career Recommendation"}
  <ArrowRight size={18} />
</button>
  </form>

{loading && (
  <div className="result-box">
    <h3>Generating your career recommendation...</h3>
    <p>Please wait while Gemini AI analyzes your profile.</p>
  </div>
)}

{error && (
  <div className="error-box">
    <p>{error}</p>
  </div>
)}

{recommendation && (
  <div className="result-box">
    <h2>Your AI Career Recommendation</h2>
    <div className="recommendation-content">
      {recommendation}
    </div>
  </div>
)}

</section>


<section className="career-form-section" id="skill-gap">
  <div className="section-heading">
    <span>AI SKILL ANALYZER</span>
    <h2>Analyze Your Skill Gaps</h2>
    <p>Discover which skills you need to reach your target career.</p>
  </div>

  <form
    className="career-form"
onSubmit={handleSkillSubmit}
  >
    <div className="form-group">
      <label>Your Current Skills</label>
      <input
        type="text"
        placeholder="Example: Python, Java, SQL"
        value={skillData.skills}
        onChange={(event) =>
          setSkillData({
            ...skillData,
            skills: event.target.value
          })
        }
        required
      />
    </div>

    <div className="form-group">
      <label>Your Target Career Role</label>
      <input
        type="text"
        placeholder="Example: AI Engineer"
        value={skillData.target_role}
        onChange={(event) =>
          setSkillData({
            ...skillData,
            target_role: event.target.value
          })
        }
        required
      />
    </div>

    <button type="submit" className="primary-button" disabled={skillLoading}>
  {skillLoading ? "Analyzing Skills..." : "Analyze My Skills"}
  <ArrowRight size={18} />
</button>
  </form>
  {skillLoading && (
  <div className="result-box">
    <h3>Analyzing your skills...</h3>
    <p>Please wait while Gemini AI identifies your skill gaps.</p>
  </div>
)}

{skillError && (
  <div className="error-box">
    <p>{skillError}</p>
  </div>
)}

{skillAnalysis && (
  <div className="result-box">
    <h2>Your Skill Gap Analysis</h2>
    <div className="recommendation-content">
      {skillAnalysis}
    </div>
  </div>
)}
</section>

<section className="career-form-section" id="interview">
  <div className="section-heading">
    <span>AI INTERVIEW PREPARATION</span>
    <h2>Generate Interview Questions</h2>
    <p>Prepare for your next interview with AI-generated questions.</p>
  </div>

  <form className="career-form" onSubmit={handleInterviewSubmit}>
    <div className="form-group">
      <label>Target Career Role</label>
      <input
        type="text"
        placeholder="Example: Java Developer"
        value={interviewRole}
        onChange={(event) => setInterviewRole(event.target.value)}
        required
      />
    </div>

    <button
      type="submit"
      className="primary-button"
      disabled={interviewLoading}
    >
      {interviewLoading ? "Generating..." : "Generate Questions"}
      <ArrowRight size={18} />
    </button>
  </form>

  {interviewLoading && (
    <div className="result-box">
      <h3>Generating interview questions...</h3>
    </div>
  )}

  {interviewError && (
    <div className="error-box">
      <p>{interviewError}</p>
    </div>
  )}

  {interviewQuestions && (
    <div className="result-box">
      <h2>Your Interview Questions</h2>
      <div className="recommendation-content">
        {interviewQuestions}
      </div>
    </div>
  )}
</section>
<section className="career-form-section" id="roadmap">
  <div className="section-heading">
    <span>AI CAREER ROADMAP</span>
    <h2>Build Your Learning Roadmap</h2>
    <p>Get a step-by-step learning plan for your dream career.</p>
  </div>

  <form className="career-form" onSubmit={handleRoadmapSubmit}>
    <div className="form-group">
      <label>Target Career Role</label>
      <input
        type="text"
        placeholder="Example: AI Engineer"
        value={roadmapRole}
        onChange={(event) => setRoadmapRole(event.target.value)}
        required
      />
    </div>

    <button type="submit" className="primary-button" disabled={roadmapLoading}>
      {roadmapLoading ? "Generating Roadmap..." : "Generate Roadmap"}
      <ArrowRight size={18} />
    </button>
  </form>

  {roadmapLoading && (
    <div className="result-box">
      <h3>Creating your learning roadmap...</h3>
    </div>
  )}

  {roadmapError && (
    <div className="error-box">
      <p>{roadmapError}</p>
    </div>
  )}

  {roadmap && (
    <div className="result-box">
      <h2>Your Career Roadmap</h2>
      <div className="recommendation-content">{roadmap}</div>
    </div>
  )}
</section>
        <section className="features" id="features">
          <div className="section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Explore AI Career Tools</h2>
            <p>Everything you need to move forward in your career.</p>
          </div>

          <div className="feature-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div className="feature-card" key={index}>
                  <div className="feature-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <a href="#about">
                    Explore <ArrowRight size={16} />
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        <section className="about" id="about">
          <BriefcaseBusiness size={30} />
          <h2>Start Building Your Career Today</h2>
          <p>
            Your personal AI assistant is here to help you take
            the next step towards your dream job.
          </p>
        </section>
      </main>

      <footer>
        <p>© 2026 CareerAI. Built with React, FastAPI and Gemini AI.</p>
      </footer>
    </div>
  );
}

export default App;
