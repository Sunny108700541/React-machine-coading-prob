import React, { useRef, useState } from "react";

const Otpage = () => {
  const [first, setfirst] = useState("");
  const [second, setsecond] = useState("");
  const [third, setthird] = useState("");

  const input1 = useRef(null);
  const input2 = useRef(null);
  const input3 = useRef(null);

  // Helper: allow only numbers & guard against undefined
  const handleNumberInput = (value) => {
    if (!value) return ""; // if undefined or empty, return empty string
    return value.replace(/[^0-9]/g, ""); // keep only digits
  };

  return (
    <div className="flex flex-col space-y-4 p-4">
      <h1 className="text-xl font-bold text-center">OTP VERIFICATION</h1>

      <div className="flex space-x-2 justify-center">
        {/* First Box */}
        <input
          type="text"
          maxLength="1"
          ref={input1}
          value={first}
          onChange={(e) => {
            const val = handleNumberInput(e.target.value);
            setfirst(val);
            if (val) input2.current.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !first) input1.current.focus();
          }}
          className="w-12 h-12 border border-gray-400 rounded text-center"
        />

        {/* Second Box */}
        <input
          type="text"
          maxLength="1"
          ref={input2}
          value={second}
          onChange={(e) => {
            if (!first) return; // do not allow typing if previous is empty
            const val = handleNumberInput(e.target.value);
            setsecond(val);
            if (val) input3.current.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !second) input1.current.focus();
          }}
          className="w-12 h-12 border border-gray-400 rounded text-center"
        />

        {/* Third Box */}
        <input
          type="text"
          maxLength="2" // allow paste, but we'll trim
          ref={input3}
          value={third}
          onChange={(e) => {
            if (!second) return; // cannot type unless previous filled
            let val = handleNumberInput(e.target.value);
            if (val.length > 1) val = val.slice(-1); // keep only last digit
            setthird(val);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !third) input2.current.focus();
          }}
          className="w-12 h-12 border border-gray-400 rounded text-center"
        />
      </div>
    </div>
  );
};

export default Otpage;
