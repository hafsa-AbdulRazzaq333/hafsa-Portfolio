import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  // const location = useLocation();

  // // check karo current path
  // const isHome = location.pathname === "/";

  return (
    <div>
      {/* <nav className={isHome ? "home-navbar" : "navbar"}> */}
      <nav className="home-navbar">
        <NavLink to="/"><li>Home</li></NavLink>
        <NavLink to="/education"><li>Education</li></NavLink>
        <NavLink to="/projects"><li>Projects</li></NavLink>
        <NavLink to="/experience"><li>Experience</li></NavLink>
        <NavLink to="/publications"><li>Publications</li></NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
