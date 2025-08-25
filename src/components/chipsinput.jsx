import React, { useState } from "react";

const Chipsinput = () => {

    const [input,setinput]=useState("")
    const [chips,setchip]=useState([]);

    const handlesubmit=(e)=>{
        if(e.key==="Enter" && input.trim()!==""){
            setchip(prev=>[...prev,input]);
            console.log("added")
            setinput("")

        }

    }

    const handleremove=(index)=>{
        const copychip=[...chips];
        copychip.splice(index,1)
        setchip(copychip);

    }


  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <h1 className="mb-2 font-bold">Chip-Input</h1>
      
      <input type="text" className="border"  value={input}  onChange={(e)=>{setinput(e.target.value)}}
      onKeyDown={(e)=>handlesubmit(e)}
      />

      {/* <div>
        {chips.map((chip, index) => <div>
            {chip}
            <button onClick={()=>{handleremove(index)}}>x</button>
        </div>)}
      </div> */}

      <div className="flex flex-wrap gap-2">
        {chips.map((chip, index) => (
            <div
            key={index}
            className="flex items-center bg-gray-200 text-gray-700 px-3 py-1 rounded-full"
            >
            <span>{chip}</span>
            <button
            onClick={() => handleremove(index)}
            className="ml-2 text-gray-500 hover:text-red-500 font-bold"
         >
            ×
      </button>
    </div>
  ))}
</div>

    </div>
    
  );
};

export default Chipsinput;
