import React, { useState } from "react";
import axios from "axios";
import {  useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const FoodPartnerLogin = () => {
  
  const [email, Setemail] = useState();
  const [password, Setepassword] = useState();
  const navigate = useNavigate()
//  
const user = {email,password}
const submitHandler = async ()=>{
  
if(password !==user.password ){
  alert("incorrect password")
  return
}
  const response = await axios.post('http://localhost:3000/food-partner/login',user,{withCredentials:true})
  console.log(response.data);
  navigate("/CreateFood")
}

  return (
    <div className="min-h-screen  bg-blue-950 flex flex-col justify-center  items-center ">
  <h1 className="text-2xl font-bold text-white mb-8 underline">
    Food Partner Login
  </h1>
  <div className=" border-2 w-auto mb-24 bg-sky-500  rounded-md">
  
<div className="mb-2 sm:flex justify-center sm:items-center  sm:gap-5 font-semibold p-2">
  <label className="">Email:</label>
  <input
    type="email"
    value={email}
    placeholder="Enter your Email"
    className="border-2 bg-blue-950  border-zinc-600  rounded-md text-white outline-none"
    onChange={(e) => {
      Setemail(e.target.value);
    }}
  />
    </div>
    <div className="mb-2 sm:flex justify-center sm:items-center sm:gap-5 font-semibold p-2">
  <label className="ml-2">Password:</label>
  <input
    type="password"
    value={password}
    placeholder="Enter your password"
    className="border-2 bg-blue-950 mr-8 border-zinc-600 rounded-md outline-none text-white"
    onChange={(e) => {
      Setepassword(e.target.value);
    }}
  />
 </div>
 <div className="w-auto flex justify-center items-center p-2 m-2 bg-blue-950 text-white rounded-md cursor-pointer not-only-of-type:">
   <button onClick={submitHandler}>Submit</button>
 </div>
 <div className="flex justify-center items-center">New to user?
  <Link to="/food-partner/register" className="text-sm text-white underline ">  Create an account</Link>
 </div>
  </div>
    </div>
  );
};

export default FoodPartnerLogin;
