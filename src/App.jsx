import React, { createContext, useContext, useState } from "react";

// Create Context
const ThemeContext = createContext();

// Header Component
function Header() {
  const { theme } = useContext(ThemeContext);

  return (
    <h2>
      Current Theme: {theme.toUpperCase()}
    </h2>
  );
}

// Theme Toggle Component
function ThemeSwitcher() {
  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <button onClick={toggleTheme}>
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
}

// Content Component
function Content() {
  const { theme } = useContext(ThemeContext);

  return (
    <div>
      <p>This is a sample content area.</p>
      <p>Theme applied:{theme} </p>
    </div>
  );
}

// Main App Component
export default function App() {
  const [theme, setTheme] = useState("light");

  const appStyle = {
    backgroundColor: theme === "light" ? "#ffffff" : "#222222",
    color: theme === "light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
    padding: "20px",
    transition: "0.3s ease",
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div style={appStyle}>
        <h1>Theme Switcher </h1>

        <Header />
        <ThemeSwitcher />
        <Content />
      </div>
    </ThemeContext.Provider>
  );
}