import React, { useState } from 'react';
import { IoSend } from "react-icons/io5";
import useSendMessage from '../../context/useSendmessage.js';
import useConversation from '../../zustand/useConversation.js';

function Typesend() {
  const [message, setMessage] = useState("");
  const { SendMessages } = useSendMessage(); // ✅ must call the hook
  const { selectedConversation } = useConversation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    await SendMessages(message);
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="p-2 border-t border-gray-700 flex items-center gap-2">
        <input
          type="text"
          placeholder="Type here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={!selectedConversation}
          className="flex-1 rounded-lg border border-gray-600 px-3 py-2 h-10 outline-none"
        />
        <button
          type="submit"
          
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-10 h-10 flex items-center justify-center"
        >
          <IoSend className="text-xl" />
        </button>
      </div>
    </form>
  );
}

export default Typesend;
