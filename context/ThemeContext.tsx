import React, { createContext, useContext, useState } from "react";

export const colors = {
  dark: {
    background: "#081120",
    card: "#111B33",
    text: "#FFFFFF",
    subtext: "#AAB4D6",
    input: "#1B2947",
  },
  light: {
    background: "#F3F4F6",
    card: "#FFFFFF",
    text: "#1F2937",
    subtext: "#4B5563",
    input: "#E5E7EB",
  }
};

const ThemeContext = createContext<any>(null);

export function ThemeProvider({ children }: any) {
  const [darkMode, setDarkMode] = useState(true);
  const theme = darkMode ? colors.dark : colors.light;

  function toggleTheme() {
    setDarkMode(prev => !prev);
  }

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);