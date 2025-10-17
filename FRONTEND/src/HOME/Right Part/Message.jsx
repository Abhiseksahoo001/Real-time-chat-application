import React from "react";

function Message({ message }) {
  const authUser = JSON.parse(localStorage.getItem("chatAppUser"));
  const itsMe = message.senderId === authUser.user._id;

  const chatName = itsMe ? "chat-end" : "chat-start";
  const chatColor = itsMe ? "bg-blue-500" : "bg-gray-700";
  const time= itsMe ? "self-end" :"self-start"

  return (
    <div className="flex flex-col px-2 mb-1">
      <div className={`chat ${chatName}`}>
        <div className={`chat-bubble text-white ${chatColor} rounded-xl`}>
          {message.message}
        </div>
      </div>
      {/* Optional timestamp */}
      <p className={`text-xs text-gray-400 mt-1 ${time}`}>
        {new Date(message.createdAt).toLocaleTimeString([],{
          hour:'2-digit',
          minute:'2-digit'
        })}
      </p>
    </div>
  );
}

export default Message;
