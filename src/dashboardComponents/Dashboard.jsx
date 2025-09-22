import React, { useState } from "react";
import "../index.css";
import ThemeToggle from "../componenets/Togglebutton";
import { useNavigate } from "react-router-dom";
import { getUsername, logout } from "./dashboardLogic";
import Card from "./Card";

function Dashboard() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  const handleLogout = () => logout(navigate);

  return (
    <>
      <header className="app_header">
        <div className="brand">
          {theme === "dark" ? (
            <img src="/trello_light.png" alt="Logo" className="brand_logo" />
          ) : (
            <img src="/trello_homepage.png" alt="Logo" className="brand_logo" />
          )}
          <span className="brand_title">Trello Clone App</span>
        </div>

        <div className="header_actions">
          <span className="username_box">Username: {getUsername()}</span>
          <button className="logout_button" onClick={handleLogout}>Logout</button>
          <div className="theme">
            <ThemeToggle onThemeChange={setTheme} />
          </div>
        </div>
      </header>
      <Card />
    </>
  );
}

export default Dashboard;
