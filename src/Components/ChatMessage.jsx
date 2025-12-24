import React from "react";
import robot from "../pics/robot.png";
import user from "../pics/user.png";
import "./Chatmassage.css";

const ChatMessage = ({ message, sender }) => (
  <div className={`chat-bubble ${sender === "user" ? "user" : "robot"}`}>
    {sender === "user" && <img src={user} alt="user" className="avatar" />}
    <span>{message}</span>
    {sender === "robot" && <img src={robot} alt="robot" className="avatar" />}
  </div>
);

export default ChatMessage;
