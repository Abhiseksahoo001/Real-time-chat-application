import React from "react";
import Users from "./Users";
import useGetAllUser from "../../context/useGetAllUser";

function User() {
  const {allUser,loading}=useGetAllUser();
  console.log("All Users",allUser,loading);
  return (
    <div className="p-2">
      {/* Header */}
      <h1 className="px-5 py-1 text-white font-normal bg-slate-500 rounded-md">
        Messages
      </h1>
      <div className="flex-1 overflow-y-auto " style={{maxHeight:"calc(100vh)"}}>
        {allUser.map((user,index) => (
          <Users key={index} user={user} />
        ))}
        {loading && <div>Loading...</div>}
        {allUser.length === 0 && !loading && <div>No users found</div>    }
       
      </div>
    </div>
  );
}

export default User;
