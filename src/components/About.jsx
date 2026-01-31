import React from "react";
import "./About.css"

const About = () => {
  return (
    <section className="section" id="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-container">
        <div className="about-graphic">
          <img src="/images/who!am.jpeg" alt="Developer Icon" />
        </div>

        {/* Right text */}
        <div className="about-text">
          <h1 className="who">Who I am ?</h1>
          <p>
            I’m a frontend developer who enjoys building clean and simple web
            interfaces.
          </p>
          <p>
            I work with{" "}
            <span className="skills">
              HTML, CSS, Tailwind, JavaScript, and React
            </span>{" "}
            to create websites that are easy to use and visually appealing.
          </p>
          <p>
            My focus is always on writing code that is simple, organized, and
            efficient, so that every project feels smooth and professional.
          </p>
          <p>
            Along the way, I keep learning and improving my skills to bring new
            ideas and creativity into the projects I work on.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
