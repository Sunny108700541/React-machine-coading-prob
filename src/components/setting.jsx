import React from "react";

const Setting = ({ data, setdata }) => {
  const { theme } = data;

  const handlechange = (e) => {
    setdata((prev) => ({ ...prev, theme: e.target.value }));
  };

  return (
    <div className="p-4 space-y-2">
      <h1 className="text-lg font-semibold">Setting page</h1>

      <label className="block">
        <input
          type="radio"
          name="theme"
          value="dark"
          checked={theme === "dark"}
          onChange={handlechange}
          className="mr-2"
        />
        Dark
      </label>

      <label className="block">
        <input
          type="radio"
          name="theme"
          value="light"
          checked={theme === "light"}
          onChange={handlechange}
          className="mr-2"
        />
        Light
      </label>
    </div>
  );
};

export default Setting;
