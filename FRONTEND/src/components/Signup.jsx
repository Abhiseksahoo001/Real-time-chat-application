import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useAuth } from "../context/Authprovider";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

function Signup() {
  const {setAuthUser}=useAuth();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password", "");

  const validatePasswordMatch = (value) =>
    value === password || "Passwords do not match";

  const onSubmit = async(data) => {
    const userInfo = {
      email: data.email,
      fullname: data.fullname,
      password: data.password,
      confirmPassword: data.confirmPassword,
    };

   await axios
      .post("http://localhost:4000/user/signup", userInfo,{ withCredentials: true })
      .then((response) => {
        console.log(response);
        if(response.data){
        toast.success(`${response.data.message}
          `)};
          
        localStorage.setItem("chatAppUser", JSON.stringify(response.data));
        setAuthUser(response.data);
        
      })
      .catch((error) => {
        console.error("There was an error!", error);
        if(error.response){
          toast.error("Error: " + error.response.data.message);
        }
      });
  };

  return (
    <div className="flex h-screen items-center justify-center w-full bg-gray-800">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border border-white px-7 py-6 rounded-md flex justify-center flex-col w-70"
      >
        <h1 className="text-2xl text-center">
          Text <span className="text-green-500 font-semibold">App</span>
        </h1>
        <h2 className="text-xl text-white">Signup</h2>
        <br />

        {/* Email */}
        <label className="input input-bordered flex items-center gap-2">
          <input
            type="email"
            className="grow"
            placeholder="Email"
            autoComplete="email"
            {...register("email", { required: true })}
          />
        </label>
        {errors.email && (
          <span className="text-red-600 text-sm">This field is required</span>
        )}
        <br />

        {/* Full name */}
        <label className="input input-bordered flex items-center gap-2">
          <input
            type="text"
            className="grow"
            placeholder="Fullname"
            autoComplete="name" 
            {...register("fullname", { required: true })}
          />
        </label>
        {errors.fullname && (
          <span className="text-red-600 text-sm">This field is required</span>
        )}
        <br />

        {/* Password */}
        <label className="input input-bordered flex items-center gap-2">
          <input
            type="password"
            className="grow"
            placeholder="Password"
            autoComplete="new-password" 
            {...register("password", { required: true })}
          />
        </label>
        {errors.password && (
          <span className="text-red-600 text-sm">This field is required</span>
        )}
        <br />

        {/* Conform password */}
        <label className="input input-bordered flex items-center gap-2">
          <input
            type="password"
            className="grow"
            placeholder="Conform password"
            autoComplete="new-password" 
            {...register("confirmPassword", {
              required: true,
              validate: validatePasswordMatch,
            })}
          />
        </label>
        {errors.confirmPassword && (
          <span className="text-red-600 text-sm">
            {errors.confirmPassword.message || "This field is required"}
          </span>
        )}

        {/* Text and button */}
        <div className="flex gap-4 items-center mt-4">
          <p>
            Have an account?
            <Link to='/login'  className="text-blue-400 hover:cursor-pointer underline">
              Login
            </Link>
          </p>
          <input
            type="submit"
            value="Signup"
            className="bg-green-500 rounded-md px-3 hover:cursor-pointer text-white"
          />
        </div>
      </form>
    </div>
  );
}

export default Signup;
