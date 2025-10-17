import React, { useEffect } from 'react';
import Chartuser from './Chartuser';
import Messages from './Messages';
import Typesend from './Typesend';
import useConversation from '../../zustand/useConversation';
import { useAuth } from '../../context/Authprovider';

function Right() {
  const { selectedConversation, setSelectedConversation } = useConversation();

  useEffect(() => {
    return setSelectedConversation(null);
  }, [setSelectedConversation]);

  return (
    <div
      className="flex flex-col border border-black w-[70%] bg-slate-900 text-gray-100"
      style={{ height: "107vh" }}
    >
      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          {/* Top: user chart */}
          <Chartuser />

          {/* Middle: messages */}
          <div className="flex-1 overflow-y-auto">
            <Messages />
          </div>

          {/* Bottom: type input */}
          <Typesend />
        </>
      )}
    </div>
  );
}

export default Right;

// ===================
// No chat selected component
// ===================
const NoChatSelected = () => {
  const { authUser } = useAuth();
  console .log("auth user value", authUser)
  return (
    <div className="flex flex-1 items-center justify-center flex-col text-center px-4">
      <h1>
        Welcome <span className="font-bold text-xl text-red-600">{authUser.user.fullname}</span>
        <br />
        No chat selected, please start conversation by selecting anyone from your contacts
      </h1>
    </div>
  );
};
