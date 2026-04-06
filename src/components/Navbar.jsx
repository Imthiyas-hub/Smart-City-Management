import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon">🏢</span>
        <span className="black">SmartCity<span className="green">Connect</span></span>
      </div>

      <button 
        className="signin-btn"
        onClick={() => navigate("/signup")}
      >
        Sign In
      </button>
    </nav>
  );
};

export default Navbar;
