
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import {
  Brain,
  BriefcaseBusiness,
  GraduationCap,
  Target,
  MessageSquare,
  Map,
  ArrowRight,
  Sparkles,
  Send,
  Bot,
  Trash2
} from "lucide-react";

import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "/api" : "http://127.0.0.1:8000");
function App() {
  useEffect(() => {
  loadChatSessions();
}, []);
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

  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState("");
  const [sessionId, setSessionId] = useState(null);
  const [chatSessions, setChatSessions] = useState([]);
const [historyLoading, setHistoryLoading] = useState(false);
  // Career Recommendation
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
          skills: formData.skills
            .split(",")
            .map((skill) => skill.trim()),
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

  // Skill Gap Analysis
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
          skills: skillData.skills
            .split(",")
            .map((skill) => skill.trim()),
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

  // Interview Questions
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
      console.error(error);
      setInterviewError(
        error.message || "Unable to connect to backend."
      );
    } finally {
      setInterviewLoading(false);
    }
  };

  // Career Roadmap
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
      console.error(error);
      setRoadmapError(
        error.message || "Unable to connect to backend."
      );
    } finally {
      setRoadmapLoading(false);
    }
  };

  // AI Chat Assistant
  
const handleChatSubmit = async (event) => {
  event.preventDefault();

  const message = chatInput.trim();

  if (!message || chatLoading) return;

  const updatedMessages = [
    ...chatMessages,
    { role: "user", content: message }
  ];

  setChatMessages(updatedMessages);
  setChatInput("");
  setChatLoading(true);
  setChatError("");

  try {
    const response = await fetch(`${API_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message,
        history: chatMessages,
        session_id: sessionId
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Chat request failed");
    }

    // Store the session ID returned by the backend
    setSessionId(data.session_id);
    await loadChatSessions();

    setChatMessages([
      ...updatedMessages,
      { role: "assistant", content: data.reply }
    ]);

  } catch (error) {
    console.error(error);
    setChatError(
      error.message || "Unable to connect to AI."
    );
  } finally {
    setChatLoading(false);
  }
};

const loadChatSessions = async () => {
  setHistoryLoading(true);

  try {
    const response = await fetch(`${API_URL}/chat/sessions`);

    if (!response.ok) {
      throw new Error("Unable to load chat history");
    }

    const data = await response.json();
    setChatSessions(data);

  } catch (error) {
    console.error("Chat history error:", error);
  } finally {
    setHistoryLoading(false);
  }
};

// Open an existing conversation
const openChatSession = async (id) => {
  try {
    const response = await fetch(
      `${API_URL}/chat/sessions/${id}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Unable to open conversation");
    }

    setSessionId(id);
    setChatMessages(data);
    setChatError("");

  } catch (error) {
    console.error(error);
    setChatError(error.message);
  }
};


// Start a new conversation
const startNewChat = () => {
  setSessionId(null);
  setChatMessages([]);
  setChatInput("");
  setChatError("");
};


// Delete a conversation
const removeChatSession = async (id) => {
  try {
    const response = await fetch(
      `${API_URL}/chat/sessions/${id}`,
      { method: "DELETE" }
    );

    if (!response.ok) {
      throw new Error("Unable to delete conversation");
    }

    setChatSessions((previous) =>
      previous.filter((session) => session.id !== id)
    );

    if (sessionId === id) {
      startNewChat();
    }

  } catch (error) {
    console.error(error);
    setChatError(error.message);
  }
};




  // Feature Cards
  const features = [
    {
      icon: Target,
      title: "Career Recommendations",
      description:
        "Discover suitable career paths based on your skills and education."
    },
    {
      icon: Brain,
      title: "Skill Gap Analysis",
      description:
        "Identify missing skills and understand what you need to learn."
    },
    {
      icon: MessageSquare,
      title: "Interview Preparation",
      description:
        "Generate interview questions for your target job role."
    },
    {
      icon: Map,
      title: "Learning Roadmap",
      description:
        "Get a structured learning plan to achieve your career goals."
    }
  ];

  return (
    <div className="app">
      {/* Navigation */}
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
          <a href="#chat">AI Chat</a>
          <a href="#about">About</a>
        </div>

        <a href="#career-form" className="nav-button">
          Get Started <ArrowRight size={16} />
        </a>
      </nav>

      <main>
        {/* Hero Section */}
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

            <a href="#career-form" className="primary-button">
              Explore Career Tools <ArrowRight size={18} />
            </a>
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

        {/* Career Recommendation */}
        <section className="career-form-section" id="career-form">
          <div className="section-heading">
            <span>PERSONALIZED AI GUIDANCE</span>
            <h2>Tell Us About Yourself</h2>
            <p>
              Enter your details to get personalized career recommendations.
            </p>
          </div>

          <form className="career-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    name: event.target.value
                  })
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
                  setFormData({
                    ...formData,
                    education: event.target.value
                  })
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
                  setFormData({
                    ...formData,
                    skills: event.target.value
                  })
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
                  setFormData({
                    ...formData,
                    target_role: event.target.value
                  })
                }
                required
              />
            </div>

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >
              {loading
                ? "Generating Recommendation..."
                : "Get AI Career Recommendation"}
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

        {/* Skill Gap Analysis */}
        <section className="career-form-section" id="skill-gap">
          <div className="section-heading">
            <span>AI SKILL ANALYZER</span>
            <h2>Analyze Your Skill Gaps</h2>
            <p>
              Discover which skills you need to reach your target career.
            </p>
          </div>

          <form className="career-form" onSubmit={handleSkillSubmit}>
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

            <button
              type="submit"
              className="primary-button"
              disabled={skillLoading}
            >
              {skillLoading ? "Analyzing Skills..." : "Analyze My Skills"}
              <ArrowRight size={18} />
            </button>
          </form>

          {skillLoading && (
            <div className="result-box">
              <h3>Analyzing your skills...</h3>
              <p>
                Please wait while Gemini AI identifies your skill gaps.
              </p>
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

        {/* Interview Preparation */}
        <section className="career-form-section" id="interview">
          <div className="section-heading">
            <span>AI INTERVIEW PREPARATION</span>
            <h2>Generate Interview Questions</h2>
            <p>
              Prepare for your next interview with AI-generated questions.
            </p>
          </div>

          <form className="career-form" onSubmit={handleInterviewSubmit}>
            <div className="form-group">
              <label>Target Career Role</label>
              <input
                type="text"
                placeholder="Example: Java Developer"
                value={interviewRole}
                onChange={(event) =>
                  setInterviewRole(event.target.value)
                }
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

        {/* Career Roadmap */}
        <section className="career-form-section" id="roadmap">
          <div className="section-heading">
            <span>AI CAREER ROADMAP</span>
            <h2>Build Your Learning Roadmap</h2>
            <p>
              Get a step-by-step learning plan for your dream career.
            </p>
          </div>

          <form className="career-form" onSubmit={handleRoadmapSubmit}>
            <div className="form-group">
              <label>Target Career Role</label>
              <input
                type="text"
                placeholder="Example: AI Engineer"
                value={roadmapRole}
                onChange={(event) =>
                  setRoadmapRole(event.target.value)
                }
                required
              />
            </div>

            <button
              type="submit"
              className="primary-button"
              disabled={roadmapLoading}
            >
              {roadmapLoading
                ? "Generating Roadmap..."
                : "Generate Roadmap"}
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
              <div className="recommendation-content">
                {roadmap}
              </div>
            </div>
          )}
        </section>

        {/* AI Chat Assistant */}
       
<section className="chat-section" id="chat">
  <div className="section-heading">
    <span>YOUR PERSONAL AI ASSISTANT</span>
    <h2>Chat With CareerAI</h2>
    <p>
      Ask anything about careers, skills, learning and interviews.
    </p>
  </div>

  <div className="chat-layout">

    {/* Chat History Sidebar */}
    <aside className="chat-sidebar">
      <div className="sidebar-heading">
        <h3>Chat History</h3>
        <button type="button" onClick={startNewChat}>
          + New Chat
        </button>
      </div>

      <div className="chat-history-list">
        {historyLoading ? (
          <p>Loading history...</p>
        ) : chatSessions.length === 0 ? (
          <p>No previous conversations</p>
        ) : (
          chatSessions.map((session) => (
            <div
              key={session.id}
              className={`history-item ${
                sessionId === session.id ? "active" : ""
              }`}
            >
              <button
                type="button"
                className="history-title"
                onClick={() => openChatSession(session.id)}
              >
                <MessageSquare size={16} />
                <span>{session.title}</span>
              </button>

              <button
                type="button"
                className="history-delete"
                onClick={() => removeChatSession(session.id)}
                title="Delete conversation"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))
        )}
      </div>
    </aside>

    {/* Main Chat Window */}
    <div className="chat-container">

      <div className="chat-header">
        <div className="chat-avatar">
          <Bot size={25} />
        </div>
        <div>
          <h3>CareerAI Assistant</h3>
          <span>AI Career Guidance</span>
        </div>
      </div>

      <div className="chat-messages">
        {chatMessages.length === 0 && (
          <div className="chat-welcome">
            <Sparkles size={30} />
            <h3>How can I help your career?</h3>
            <p>Choose a question or type your own.</p>

            {[
              "How can I become an AI Engineer?",
              "Which programming language should I learn?",
              "How do I prepare for technical interviews?",
              "Suggest projects for my resume."
            ].map((question) => (
              <button
                type="button"
                className="suggestion-button"
                key={question}
                onClick={() => setChatInput(question)}
              >
                {question}
              </button>
            ))}
          </div>
        )}

        {chatMessages.map((msg, index) => (
          <div
            className={`chat-message ${msg.role}`}
            key={msg.id || index}
          >
            <div className="message-avatar">
              {msg.role === "assistant" ? (
                <Bot size={18} />
              ) : (
                "You"
              )}
            </div>

            <div className="message-content">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || "");

                    return !inline && match ? (
                      <SyntaxHighlighter
                        style={oneDark}
                        language={match[1]}
                        PreTag="div"
                        {...props}
                      >
                        {String(children).replace(/\n$/, "")}
                      </SyntaxHighlighter>
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  }
                }}
              >
                {msg.content}
              </ReactMarkdown>
            </div>
          </div>
        ))}

        {chatLoading && (
          <div className="chat-typing">
            <Bot size={18} />
            CareerAI is thinking...
          </div>
        )}

        {chatError && (
          <p className="chat-error">{chatError}</p>
        )}
      </div>

      <form
        className="chat-input-area"
        onSubmit={handleChatSubmit}
      >
        <input
          type="text"
          placeholder="Ask your career question..."
          value={chatInput}
          onChange={(event) => setChatInput(event.target.value)}
          disabled={chatLoading}
        />

        <button
          type="submit"
          disabled={chatLoading || !chatInput.trim()}
        >
          <Send size={19} />
        </button>
      </form>

      <button
        type="button"
        className="clear-chat"
        onClick={startNewChat}
      >
        <Trash2 size={15} /> New conversation
      </button>

    </div>
  </div>
</section>


        {/* Features */}
        <section className="features" id="features">
          <div className="section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Explore AI Career Tools</h2>
            <p>
              Everything you need to move forward in your career.
            </p>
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

        {/* About */}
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
        <p>
          © 2026 CareerAI. Built with React, FastAPI and Gemini AI.
        </p>
      </footer>
    </div>
  );
}

export default App;
