import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import useGetAllUser from "../../context/useGetAllUser";
import useConversation from "../../zustand/useConversation";
import toast from "react-hot-toast";
function Search() {
  const [search,setSearch] = useState('')
  const {allUser} =useGetAllUser()
  const {setSelectedConversation} = useConversation()
    const handleSubmit = (e) => {
     
  e.preventDefault();
   console.log(e.target.value)
  
  if (!search) return;

  const conversation = allUser.find((user) =>
    user.fullname.toLowerCase().includes(search.trim().toLowerCase())
  );

  if (conversation) {
    setSelectedConversation(conversation);
    setSearch("");
    toast.success("user found")
  } else {
    toast.error("User not found");
  }
};

  return (
    <div className=" px-7 py-6"> {/* margin from left and top */}
      <form onSubmit={handleSubmit}>
       <div className="flex space-x-3 h-[90%]">
         <label className="input flex items-center w-[90%]">
          <input
            type="search"
            required
            placeholder="Search"
            value={search}
            onChange={(e)=>
            setSearch(e.target.value)}
            className="grow outline-none rounded bg-transparent text-white px-3 py-1"
          />
        </label>
        <button>
            <FaSearch  className='text-5xl p-2 hover:bg-gray-600 rounded-full duration-300'/>
        </button>
       </div>
      </form>
    </div>
  );
}

export default Search;
