import React from "react";
import "./Projects.css";
import ProjectpageCard from "../components/ProjectpageCard";

const Projects = () => {
  return (
    <div className="projectpage-container">
      <section className="section brief-section">
        <div className="briefing">
          <p>
            Projects that capture my learning journey, where I explored new
            technologies and transformed ideas into working websites.
          </p>
        </div>
        <div className="btns">
          <a href="#proj">
            <button className="edu-btn">Visit My Projects</button>
          </a>
        </div>
      </section>
      <section className="section">
        <h2 className="section-title" id="proj">My Projects</h2>
        <div className="projects-container">
          <ProjectpageCard
            title="To-Do List App"
            description="A React-based task management application that helps users stay organized in their daily routine. It allows adding new tasks, editing existing ones, marking them as complete, and deleting when no longer needed. This project focuses on practicing React concepts such as state management, reusable components, and dynamic rendering, while keeping the UI clean and user-friendly."
            src="./images/list-front.png"
            lang="React-JS &nbsp;&nbsp; Tailwind-CSS "
            tool="Visual Studio Code"
            demoLink="http://localhost:5173/"
            githubLink="https://github.com/hafsa-AbdulRazzaq333/TodoApp.git"
          />
          <ProjectpageCard
            title="Quran Player"
            description="A simple and interactive web-based Quran audio player that lets users listen to Quran recitations with ease. It is designed with a clean layout for smooth navigation and a focus on accessibility. The project highlights working with HTML, CSS, and JavaScript to manage audio playback, providing an intuitive experience for anyone who wants to listen and follow along conveniently."
            src="./images/q-front.png"
            lang="HTML &nbsp;&nbsp; CSS &nbsp;&nbsp; JavaScript"
            tool="Visual Studio Code"
            demoLink="http://127.0.0.1:3000/index.html"
            githubLink="https://github.com/hafsa-AbdulRazzaq333/QuranPlayer.git"
          />
        </div>
      </section>
    </div>
  );
};

export default Projects;
