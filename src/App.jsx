import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hello Hassan! How can I help you today?",
    },
  ]);

  const handleSend = async () => {
    if (message.trim() === "") return;

    const userMessage = message;

    // Show user message
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");

    try {
      console.log("Sending request...");

      const response = await fetch("http://localhost:5678/webhook/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      console.log("Status:", response.status);

      // Read response as text first
      const text = await response.text();

      console.log("n8n response:", text);

      if (!text) {
        setMessages((prev) => [
          ...prev,
          {
            role: "ai",
            text: "n8n returned an empty response.",
          },
        ]);

        return;
      }

      // Convert response to JSON
      const data = JSON.parse(text);

      console.log("Parsed data:", data);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: data.reply || JSON.stringify(data),
        },
      ]);
    } catch (error) {
      console.error("Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Error connecting to AI.",
        },
      ]);
    }
  };

  return (
    <div className="container">
      <h1>🤖 AI Chatbot</h1>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.role}`}>
            {msg.role === "user" ? "👤 " : "🤖 "}
            {msg.text}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Ask anything..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default App;
