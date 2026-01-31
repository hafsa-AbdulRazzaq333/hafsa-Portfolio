import React from "react";
import "./AchievementCard.css"

const AchievementCard = ({ title, year, description }) => {
  return (
    <div className="achieve-card">
      <h3 className="achieve-title">{title}</h3>
      <p className="achieve-year"><strong>Year:</strong> {year}</p>
      <p className="achieve-desc">{description}</p>
    </div>
  );
};

export default AchievementCard;
