import React, { useState } from "react";
import { CgLogOut } from "react-icons/cg";
import axios from "axios";
import toast from "react-hot-toast";
// import Cookies from "js-cookie";
// import { useNavigate } from "react-router-dom";

function Logout() {
  //  const navigate =useNavigate();
  const [,setLoading] = useState(false);

  const handellogout = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:4000/user/logout",
        {}, // empty POST body
        { withCredentials: true } // axios config
      );

      localStorage.removeItem("chatAppUser");
      // Cookies.remove("token");

      console.log("Logout response:", res.data);
      // navigate("/login"); // Redirect to login page after logout
      toast.success("Logout Successful");
      window.location.href = "/login"; // Redirect to login page after logout
    } catch (error) {
      console.log("Error in handellogout", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-1 rounded-sm bg-slate-800">
      <div>
        <CgLogOut
          onClick={handellogout}
          className="text-5xl p-2 hover:bg-gray-600 rounded-full duration-300 bg-blue-600"
        />
      </div>
    </div>
  );
}

export default Logout;
