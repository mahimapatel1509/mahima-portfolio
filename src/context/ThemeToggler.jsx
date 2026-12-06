import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export default function ThemeToggler({ children }) {
  const [darkTheme, setDarkTheme] = useState(() => {
    return JSON.parse(localStorage.getItem("theme")) || false;
  });
  const themeClasses = darkTheme
    ? "bg-black text-white"
    : "bg-white text-black";
  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(darkTheme));
  }, [darkTheme]);
  return (
    <>
      <ThemeContext.Provider value={{ darkTheme, setDarkTheme, themeClasses }}>
        {children}
      </ThemeContext.Provider>
    </>
  );
}
