import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="container">
      <div className="hero">
        <h2 className="name-logo">
          <span className="hafsa">hafsa</span>
          <span className="fname">abdulrazaq</span>
        </h2>
        <div className="hero-text">
          <p>Innovating the Web With</p>
          <h1>
            <span className="design">Frontend Development</span>
          </h1>
          <p className="about">
            ✨ Skilled in HTML, CSS, Tailwind, JavaScript & React — building
            responsive websites.
          </p>
          <div className="hero-buttons">
            <a href="#about">
              <button className="btn-portfolio">View Portfolio</button>
            </a>
            <a href="#contact">
              <button className="btn-contact">Contact Me</button>
            </a>
          </div>
          <p className="location">
            <span>Wazirabad, Pakistan</span>
          </p>
        </div>

        <img src="/images/girl.png" alt="Hafsa" className="girl" />
      </div>
    </div>
  );
};

export default Hero;
