import React from "react";
import "./Footer.css"
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Section */}
      <div className="footer-top">
        <h2 className="footer-brand">Hafsa’s Portfolio</h2>

        <ul className="footer-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="footer-socials">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
            <Github size={22} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
            <Linkedin size={22} />
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
            <Twitter size={22} />
          </a>
          <a href="mailto:someone@email.com">
            <Mail size={22} />
          </a>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Hafsa Abdul Razaq. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
