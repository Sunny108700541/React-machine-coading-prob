import React from "react";

const Interest = ({ data, setdata }) => {
  const { interest } = data;

  const handlechange=(e,name)=>{
    setdata((prev)=>({...prev,interest:e.target.checked?[...prev.interest,e.target.name]:prev.interest.filter((i)=>i!==e.target.name)}));



  }

  return (
    <div className="p-4">
      <h1 className="mb-4 text-lg font-medium">Interest</h1>

      <label className="block mb-2">
        <input
          type="checkbox"
          name="coading"
          checked={interest.includes("coading")}
          onChange={handlechange}
          className="mr-2"
        />
        coading
      </label>

      <label className="block mb-2">
        <input
          type="checkbox"
          name="music"
          checked={interest.includes("music")}
          onChange={handlechange}
          className="mr-2"
        />
        Music
      </label>

      <label className="block mb-2">
        <input
          type="checkbox"
          name="dev"
          checked={interest.includes("dev")}
          onChange={handlechange}
          className="mr-2"
        />
        dev
      </label>
    </div>
  );
};

export default Interest;
