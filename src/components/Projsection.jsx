import React from "react";
import { NavLink } from "react-router-dom";
import "./Projsection.css";
import Projectcard from "./Projectcard";

const Projsection = () => {
  return (
    <div className="section">
      <h2 className="section-title">My Projects</h2>
      <div className="project-container">
        <Projectcard
          src="/images/camper-cafe.png"
          title="CAMPER CAFE"
          description="A stylish café website showcasing different kinds of coffees and desserts along with their prices. Designed with a clean and modern layout for a smooth browsing experience."
        />
        <Projectcard
          src="/images/quran-player.png"
          title="QURAN PLAYER"
          description="A simple and user-friendly Quran audio player with Play, Pause, Next, and Previous controls. It also allows users to add new Surah audios for a smooth and flexible listening experience."
        />
        <Projectcard
          src="/images/todo-list.png"
          title="TODO LIST"
          description="A simple productivity app that lets users add, edit, and delete tasks with ease. Built with a clean and responsive design to ensure smooth task management across devices."
        />
      </div>
      <NavLink to="/projects">
        <button className="proj-btn">Visit all projects</button>
      </NavLink>
    </div>
  );
};

export default Projsection;
