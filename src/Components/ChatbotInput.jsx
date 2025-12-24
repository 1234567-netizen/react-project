import React, { useState } from "react";
import "./ChatbotInput.css";

const ChatbotInput = ({ chatdatas, setchatdata }) => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);


  const getBotReply = (userMessage) => {
    const msg = userMessage.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hello! How can I help you? 😊";
    }

    if (msg.includes("react")) {
      return "React is a JavaScript library for building user interfaces.";
    }

    if (msg.includes("javascript")) {
      return "JavaScript is used to make websites interactive.";
    }

    if (msg.includes("help")) {
      return "Sure! Tell me what you need help with.";
    }

    return "Sorry, I didn’t understand that 🤖";
  };

  const sendMsg = () => {
    if (!message.trim()) return;

    // 1️⃣ Add USER message
    const userMessage = { message, sender: "user" };
    setchatdata([...chatdatas, userMessage]);
    setMessage("");
    setLoading(true);

    // 2️⃣ BOT reply (static) after 700ms
    setTimeout(() => {
      const botReply = getBotReply(message);
      setchatdata(prev => [
        ...prev,
        { message: botReply, sender: "robot" },
      ]);
      setLoading(false);
    }, 700);
  };

  return (
    <div className="input-container">
      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMsg()}
      />
      <button onClick={sendMsg} disabled={loading}>
        {loading ? "..." : "Send"}
      </button>
    </div>
  );
};

export default ChatbotInput;
