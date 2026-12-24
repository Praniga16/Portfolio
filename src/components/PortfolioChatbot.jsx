
import { useState } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import "./PortfolioChatbot.css";

const responses = {
  "who is praniga":
    "Praniga is an Artificial Intelligence and Data Science Engineering student interested in AI, Machine Learning, Data Science, and Full-Stack Development.",

  "skills":
    "Praniga works with Python, Java, JavaScript, React, HTML, CSS, Django, Flask, FastAPI, SQL, and Machine Learning.",

  "projects":
    "Some projects include EcoSort AI, SecurePass, Smart To-Do List, and Price Comparison ChatBOT. Ask me about any project to learn more!",

  "ecosort":
    "EcoSort AI is a waste segregation application using CNN and MobileNetV2 transfer learning. It classifies waste into cardboard, glass, metal, paper, plastic, and trash.",

  "securepass":
    "SecurePass is a password manager built with Django and PostgreSQL. It includes encrypted password storage, password generation, search, filtering, and favorite credentials.",

  "certifications":
    "Praniga completed the Oracle Cloud Infrastructure Generative AI Professional course in October 2025.",

  "contact":
    "You can connect with Praniga through LinkedIn or GitHub using the links available in this portfolio."
};

function getResponse(message) {
  const text = message.toLowerCase();

  for (const keyword in responses) {
    if (text.includes(keyword)) {
      return responses[keyword];
    }
  }

  return "I'm still learning about Praniga! Try asking about her skills, projects, EcoSort AI, SecurePass, certifications, or contact details.";
}

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 👋 I'm Praniga's portfolio assistant. Ask me about her skills, projects, or experience!"
    }
  ]);

  const sendMessage = (message = input) => {
    if (!message.trim()) return;

    const reply = getResponse(message);

    setMessages((previous) => [
      ...previous,
      { sender: "user", text: message },
      { sender: "bot", text: reply }
    ]);

    setInput("");
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div>
              <h3>Portfolio Assistant</h3>
              <span>Ask me about Praniga</span>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={20} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${message.sender}`}
              >
                {message.sender === "bot" ? (
                  <Bot size={18} />
                ) : (
                  <User size={18} />
                )}
                <p>{message.text}</p>
              </div>
            ))}
          </div>

          <div className="chatbot-suggestions">
            {["Who is Praniga?", "Skills", "Projects", "Certifications"].map(
              (question) => (
                <button
                  key={question}
                  onClick={() => sendMessage(question)}
                >
                  {question}
                </button>
              )
            )}
          </div>

          <form
            className="chatbot-input"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask something..."
              aria-label="Ask the portfolio assistant"
            />
            <button type="submit" aria-label="Send message">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
      </button>
    </div>
  );
}
