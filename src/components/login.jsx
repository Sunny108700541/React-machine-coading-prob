//import { useState } from "react";
import React ,{useState} from "react";

const Login=()=>{

    const [username,setusername]=useState("");
    const [password,setpassword]=useState("");

    const handlesubmit=async (e)=>{
        e.preventDefault();

        const response=await fetch("http://localhost:3000/login",{
            method:"Post",
            headers:{
                "Content-Type": "application/json",
            },
            body:JSON.stringify({username,password}),

        })
        console.log(username);
        console.log(password);
        setusername("");
        setpassword("");
    }



    return(
        <div   className="flex items-center justify-center min-h-screen bg-gray-100">
            
            <form  className="flex flex-col justify item-center bg-white p-6 rounded-2xl shadow-md w-80" onSubmit={handlesubmit}>
                <h1 className="flex items-center justify-center font-bold">Login</h1>
            <label htmlFor="username" className="mb-1 font-medium">username</label>
            <input className="border rounded-md px-3 py-2 mb-4" type="text" id="username" value={username} onChange={(e)=>setusername(e.target.value)}/>

            <label htmlFor="password" className="mb-1 font-medium">password</label>
            <input className="border rounded-md px-3 py-2 mb-4" type="password" value={password} onChange={(e)=>setpassword(e.target.value)} />

            <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md font-semibold">submit</button>

            </form>
        </div>
    ) 
}

export default Login