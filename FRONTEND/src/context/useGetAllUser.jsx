import React ,{useState}from 'react'
import { useEffect } from 'react';
import Cookie from 'js-cookie' 
import axios from 'axios';

function useGetAllUser() {
 const [allUser,setAllUser]=useState([]);
 const [loading,setLoading]=useState(false);
 useEffect(()=>{
    const getUsers = async()=>{
       setLoading(true);
   try {
     const token  = Cookie.get('token');
     const response = await axios.get('http://localhost:4000/user/alluser',{
        withCredentials:true,
        headers:{
           Authorization:`Bearer ${token}`
        }, 
    });
    setAllUser(response.data.filteredusers);
    setLoading(false);
   } catch (error) {
    console.log("Error in useGetAllUser",error);
   }
 };
    getUsers();
},[])
    return {allUser,loading};
}
export default useGetAllUser
