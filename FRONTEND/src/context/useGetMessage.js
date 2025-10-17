import { useState, useEffect } from 'react';
import axios from 'axios';
import useConversation from '../zustand/useConversation.js';


function useGetMessage() {
  const [loading, setLoading] = useState(false);
  const { messages, setMessage, selectedConversation } = useConversation();

  useEffect(() => {
    const getMessage = async () => {
      setLoading(true);
      if (selectedConversation && selectedConversation._id) {
        
        try {
          const res = await axios.get(
            `http://localhost:4000/message/get/${selectedConversation._id}`,
            { withCredentials: true }
          );
          console.log('Messages fetched:', res.data);
          setMessage(res.data);
          setLoading(false);
        } catch (err) {
          console.error('Error fetching messages:', err);
          setLoading(false);
          
        } 
      }
    };

    getMessage();
  }, [selectedConversation, setMessage]);

  return { loading, messages };
}

export default useGetMessage;
