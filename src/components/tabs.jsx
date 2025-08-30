import React,{useState} from "react";
import Profile from "./profile";
import Interest from "./interest";
import Setting from "./setting";
import Searchbar from "./searchbar";

const Tabs=()=>{

    const [data,setdata]=useState({
        name:"Sunny",
        email:"sunny@gmail.com",
        interest:["coading","dev"],
        theme:"dark"
    })
    const [activetab,setactivetab]=useState(0);

    const tabs=[
        { name:"profile", component:Profile },
        { name:"interest", component:Interest },
        { name:"setting", component:Setting }
    ];
    const handlesubmit=()=>{
        console.log(data);
    }
    const Activetab=tabs[activetab].component;

    return (
        <>
        <div className="flex">
            {tabs.map((tab,index)=>(
              <div  
                key={index}
                className="px-4 py-2 border border-black cursor-pointer"
                onClick={() => setactivetab(index)}
              >
                {tab.name}
              </div>
            ))}
        </div>
        <div className="mt-4">
            <Activetab data={data} setdata={setdata}/>
        </div>

        {activetab === tabs.length - 1 && <button className="mt-4 px-4 py-2 border border-black text-red-500" onClick={handlesubmit}>Submit</button>}
        </>
    )
}

export default Tabs;
