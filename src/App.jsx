import React, { useState, useRef, useEffect } from "react";
import ChatbotInput from "./Components/ChatbotInput.jsx";
import ChatData from "./Components/ChatData.jsx";
import "./App.css";

const App = () => {
  const [chatdatas, setchatdata] = useState([
    { message: "Hello chatbot", sender: "user" },
    { message: "Hi! How can I help you?", sender: "robot" },
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatdatas]);

  return (
    <div className="chat-container">
      <div className="chat-header">🤖 My Chatbot</div>
      <div className="chat-messages">
        <ChatData chatdatas={chatdatas} />
        <div ref={chatEndRef} />
      </div>
      <ChatbotInput chatdatas={chatdatas} setchatdata={setchatdata} />
    </div>
  );
};

export default App;
