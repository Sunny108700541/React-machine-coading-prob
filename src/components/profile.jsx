import React,{useState} from "react";

const Profile=({data,setdata})=>{
    const {name,email}=data;

    const handledata=(e,item)=>{
        setdata(prev=>({
            ...prev,[item]:e.target.value
        }))

    }

    return (
        <div>
            <label htmlFor="name">Name</label>
            <input id="name" className="border black" type="text"  value={name} onChange={(e)=>handledata(e,"name")}/>

            <label htmlFor="email">Email</label>
            <input id="email" className="border black" type="email"  value={email} onChange={(e)=>handledata(e,"email")}/>
        </div>
    )

}


export default Profile;