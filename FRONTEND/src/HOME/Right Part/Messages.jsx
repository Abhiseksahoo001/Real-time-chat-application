import React, { useEffect, useRef } from 'react';
import Message from './Message';
import useGetMessage from '../../context/useGetMessage.js';
import useGetSocketMessages from '../../context/useGetSocketMessages.js';
import Loading from '../../components/Loading.jsx';

function Messages() {
  const { loading, messages } = useGetMessage();
  const lastMsgRef= useRef(null);
  useGetSocketMessages() ; //listening upcomming messages

  // Auto-scroll to the latest message when messages change
  useEffect(() => {
    setTimeout(()=>{
  if(lastMsgRef.current){
   lastMsgRef.current?.scrollIntoView({ behavior: 'smooth' });

    }
    },100);
    
  }, [messages]);

  return (
    <div
      className="flex-1 overflow-auto p-2"
      style={{ maxHeight: 'calc(92vh - 8vh)' }}
    >
      {loading && <Loading />}

      {!loading && messages.length === 0 && (
        <div className="flex justify-center items-center h-full text-gray-500">
          <p className="text-white text-center mt-[30%] blink text-xl">
            Say! Hi to start the conversation
          </p>
        </div>
      )}

      {!loading && messages.length > 0 && (
        <div className="flex flex-col gap-2">
          {messages.map((message) => (
            <Message key={message._id} message={message} />
          ))}
          <div ref={lastMsgRef} />
        </div>
      )}

      {/* Blinking text animation */}
      <style>{`
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0; }
        }
        .blink {
          animation: blink 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default Messages;
