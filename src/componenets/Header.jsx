import ThemeToggle from "./Togglebutton";
import React, { useState} from "react";


function Header() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  return (
    <header className="app_header">
      <div className="brand">
        {theme === "dark" ? (
          <img src="/trello_light.png" alt="Brand Logo" className="brand_logo" />
        ) : (
          <img src="/trello_homepage.png" alt="Brand Logo" className="brand_logo" />
        )}
        <span className="brand_title">Trello Clone App</span>
      </div>

      <div className="theme">
        <ThemeToggle onThemeChange={setTheme} /> {/* 🔥 pass callback */}
      </div>
    </header>
  );
}

export default Header;
