
import React, { useState } from "react";
import axios from "axios";
import "./AIAssistant.css";

function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e) => {
    e.preventDefault();

    if (!question.trim()) return;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || !user.id) {
      alert("Please log in again.");
      return;
    }

    const currentQuestion = question.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: currentQuestion }
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await axios.get(
        `http://localhost:8001/ask/${user.id}`,
        {
          params: { question: currentQuestion }
        }
      );

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: response.data.answer }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Unable to get an answer. Please try again."
        }
      ]);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-page">
      <div className="ai-header">
        <h1>AI Assistant</h1>
        <p>Ask questions about your saved notes.</p>
      </div>

      <div className="ai-chat">
        {messages.length === 0 && (
          <div className="ai-welcome">
            <h2>How can I help you?</h2>
            <p>Ask me anything about the information in your notes.</p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`ai-message ${message.role}`}
          >
            <span>
              {message.role === "user" ? "You" : "AI Assistant"}
            </span>
            <p>{message.text}</p>
          </div>
        ))}

        {loading && (
          <div className="ai-loading">Thinking...</div>
        )}
      </div>

      <form className="ai-input-area" onSubmit={handleAsk}>
        <input
          type="text"
          placeholder="Ask something about your notes..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          disabled={loading}
        />

        <button type="submit" disabled={loading || !question.trim()}>
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}

export default AIAssistant;
