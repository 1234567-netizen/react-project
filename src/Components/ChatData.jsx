import React from "react";
import ChatMessage from "./ChatMessage.jsx";

const ChatData = ({ chatdatas }) => (
  <>
    {chatdatas.map((chat, index) => (
      <ChatMessage
        key={index}
        message={chat.message}
        sender={chat.sender}
      />
    ))}
  </>
);

export default ChatData;
