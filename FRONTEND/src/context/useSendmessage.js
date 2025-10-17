

import { useState } from 'react';
import axios from 'axios';
import useConversation from '../zustand/useConversation.js';

const useSendMessage = () => {
  const [loading, setLoading] = useState(false);

  // ✅ Must call the Zustand hook as a function
  const { messages, setMessage, selectedConversation } = useConversation();

  const SendMessages = async (messageText) => {
    if (!selectedConversation?._id) {
      console.warn("No conversation selected!");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        `http://localhost:4000/message/send/${selectedConversation._id}`,
        { message: messageText },
        { withCredentials: true }
      );

      console.log('Message sent:', res.data);

      // ✅ Update Zustand state by replacing the array
      setMessage([...messages, res.data.newMessage]);

    } catch (err) {
      console.error("Error in send messages:", err);
    } finally {
      setLoading(false);
    }
  };

  return { loading, SendMessages };
};

export default useSendMessage;
