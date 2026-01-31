import React from "react";
import "./ProjectpageCard.css";

const ProjectpageCard = ({ title, description, src, lang, tool, demoLink, githubLink }) => {
  return (
    <div className="projcard">
        <div className="img-cont"><img src={src} alt={title} className="projcard-img" /></div>
      <div className="content-container">
        <h2 className="projcard-title">{title}</h2>
        <p className="projcard-desc">{description}</p>
        <p className="langs"><strong>Languages:   </strong>{lang}</p>
        <p className="tools"><strong>Tools:   </strong>{tool}</p>
        <div className="projcard-links">
          {demoLink && (
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Live Demo
            </a>
          )}
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectpageCard;
