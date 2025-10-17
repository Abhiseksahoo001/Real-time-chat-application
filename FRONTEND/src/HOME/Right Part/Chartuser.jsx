import React from "react";
import useConversation from "../../zustand/useConversation";
import { useSocketContext } from '../../context/SocketContext.jsx';
function Chartuser( ) {
  const { selectedConversation } = useConversation();
  const{onlineUser} = useSocketContext()
  // Decide color based on status
  const getOnlineUserStatus = (userId)=>
  {
    return onlineUser.includes(userId)?"Online":"Offline"
  }


  const statusColor = selectedConversation && getOnlineUserStatus(selectedConversation._id) === "Online"
  ? "text-green-400"
  : "text-red-400";


  return (
    <div className="flex space-x-3 items-center justify-center h-[8vh] bg-gray-700 hover:bg-slate-500 p-2 rounded-lg">
      <div className="avatar">
        <div className="w-14 rounded-full overflow-hidden ring ring-offset-2 ring-gray-500">
          <img
            src="https://img.daisyui.com/images/profile/demo/gordon@192.webp"
            alt="User avatar"
          />
        </div>
      </div>

      <div>
        <h1 className="text-xl font-semibold">
          {selectedConversation ? selectedConversation.fullname : "Select a user"}
        </h1>
        <span className={`text-sm ${statusColor}`}>{getOnlineUserStatus(selectedConversation._id)}</span>
      </div>
    </div>
  );
}

export default Chartuser;
