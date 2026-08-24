import React from "react";
import { useState, useEffect } from "react";
function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    let currentState;
    try {
      currentState = JSON.parse(
        localStorage.getItem(key) || string(defaultValue),
        setValue(defaultValue),
      );
    } catch (e) {
      currentState = defaultValue;
    }
    return currentState;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

export default useLocalStorage;
