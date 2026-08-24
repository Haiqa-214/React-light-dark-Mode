import React from "react";
import useLocalStorage from "./LocalStorage.jsx";

import { useState } from "react";
function Index() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  function handleToggleState() {
    setTheme(theme === "light" ? "dark" : "light");
    console.log(theme);
  }
  return (
    <>
      <div
        className={`min-h-screen w-screen text-center p-50 ${
          theme === "light" ? "bg-white text-black" : "bg-black text-white"
        }`}
      >
        <h1 className="text-3xl font-bold mb-6">Hi! I am a React Developer</h1>
        <div>
          <button
            className="m-6 px-8 py-4 rounded-2xl bg-blue-800 text-white font-semibold shadow-lg hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all duration-300"
            onClick={() => {
              handleToggleState();
            }}
          >
            Toggle
          </button>
        </div>
      </div>
    </>
  );
}

export default Index;
