import React from 'react'
import { useForm } from "react-hook-form";
import axios from 'axios';
import { useAuth } from '../context/Authprovider';  
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
function Login() {
  const {authUser,setAuthUser}=useAuth();
  const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm();
  const onSubmit = (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };

    axios
      .post("http://localhost:4000/user/login", userInfo,{withCredentials: true})
      .then((response) => {
        if(response.data){
        console.log(response.data);
        toast.success(`${response.data.message}`);
        }
        localStorage.setItem("chatAppUser", JSON.stringify(response.data));
        setAuthUser(response.data);
        console.log("Auth User in Login:", authUser);
       
      })
      .catch((error) => {
        console.error("There was an error!", error);
        if(error.response){
          toast.error("Error: " + error.response.data.message);
        }
      });
  };
  return (
    <>
    <div className='flex h-screen  items-center justify-center w-full bg-gray-800'>
      <form onSubmit={handleSubmit(onSubmit)} className='border border-white px-6 py-5 rounded-md flex justify-center flex-col w-70 '>
         <h1 className='text-2xl text-center'>Text <span className='text-green-500 font-semibold'>App</span></h1>
         <h2 className='text-xl text-white '>Login</h2>
         <br/>
{/* Email */}
<label className="input input-bordered flex items-center gap-2">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4 opacity-70">
    <path
      d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
    <path
      d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
  </svg>
  <input type="text" className="grow" placeholder="Email" autoComplete='off' {...register("email", { required: true })}/>
</label>
{errors.email && (
          <span className="text-red-600 text-sm">This field is required</span>
        )}
<br/>
{/*password*/}
<label className="input input-bordered flex items-center gap-2">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4 opacity-70">
    <path
      fillRule="evenodd"
      d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
      clipRule="evenodd" />
  </svg>
  <input type="password" className="grow" placeholder="password" 
  autoComplete='off' 
  {...register("password", { required: true })}/>
</label>
{errors.password && (
          <span className="text-red-600 text-sm">This field is required</span>
        )}
<div className='flex gap-4 items-center mt-4'>
    <p>Have an account?<Link to= '/signup' className='text-blue-400 hover:cursor-pointer underline'>Signup</Link></p>
    <input type="submit" value="Login" className='bg-green-500 rounded-md px-3 hover:cursor-pointer text-sliver-100'   />
</div>
      </form>
    </div>
    </>
  )
}

export default Login
