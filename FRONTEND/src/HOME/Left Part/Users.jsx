import React from 'react'
import useConversation from '../../zustand/useConversation.js'
import { useSocketContext } from '../../context/SocketContext.jsx';
function Users({user}) {
  
  const {selectedConversation,setSelectedConversation}=useConversation();
  const isSelected = selectedConversation? selectedConversation._id === user._id : false;
  const{onlineUser} = useSocketContext()
  //check  user is part of online user which is store in online
  const isOnline = onlineUser.includes(user._id)
  console.log("isSelected",isSelected);
  return (
    <div onClick={()=>setSelectedConversation(user)} className={isSelected ? "bg-slate-700 duration-300 rounded-md":""}>
      <div className="flex items-center space-x-4 hover:bg-slate-800 rounded-md p-2 mt-2 h-[8vh]">
        {/* Avatar */}
        <div className={`avatar ${isOnline?"avatar-online":""} `}>
          <div className="w-10 rounded-full overflow-hidden">
            <img
              src="https://img.daisyui.com/images/profile/demo/gordon@192.webp"
              alt="User Avatar"
            />
          </div>
        </div>

        {/* User Info */}
        <div className="font-mono ">
          <h1 className="text-sm font-semibold">{user.fullname}</h1>
          <span className="text-sm text-gray-400">{user.email}</span>
        </div>
      </div>
    </div>
  )
}

export default Users
