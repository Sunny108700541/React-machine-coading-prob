import React, { useEffect, useState } from "react";

const Searchbar = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState([]);
  const [showresult, setShowResult] = useState(false);
  const [cache, setCache] = useState({});
  const [lastkey,setlastkey]=useState("");

  const fetchData = async () => {
    if(lastkey=="Backspace"){
      return;
    }
    if (cache[input]) {
      console.log("cache result");
      setResult(cache[input]);
      return;
    }
    console.log("API CALL");
    if (!input) {
      setResult([]);
      return;
    }
    const data = await fetch("https://dummyjson.com/recipes/search?q=" + input);
    const json = await data.json();
    setResult(json?.recipes || []);
    setCache((prev) => ({ ...prev, [input]: json?.recipes }));
  };

  useEffect(() => {
    const timer = setTimeout(fetchData, 300);
    return () => {
      clearTimeout(timer);
    };
  }, [input]);

  return (
    <div className="w-80 mx-auto mt-10 relative">
      <h1 className="mb-2 font-bold text-lg">Search Result</h1>
      
      <input
        className="w-full border border-black rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        type="text"
        placeholder="Search recipes..."
        onFocus={() => setShowResult(true)}
        onBlur={() => setTimeout(() => setShowResult(false), 150)} // small delay so clicks register
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e)=>setlastkey(e.key)}
      />

      {/* Dropdown */}
      {showresult && result.length > 0 && (
        <ul className="absolute w-full bg-white border border-gray-300 mt-1 rounded shadow-md max-h-60 overflow-y-auto z-10">
          {result.map((res) => (
            <li
              key={res.id}
              onMouseDown={() => {
                setInput(res.name);    // fill input with selected value
                setShowResult(false);  // close dropdown
              }}
              className="px-3 py-2 hover:bg-blue-100 cursor-pointer"
            >
              {res.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Searchbar;

// improvement is dont call api when  we click on backspace button.