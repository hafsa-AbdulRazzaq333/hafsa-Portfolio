import React from "react";
import "./PublicationCard.css";

const PublicationCard = ({ title, author, source, date, link }) => {
  return (
    <div className="pub-card">
      <h3 className="pub-title">{title}</h3>
      <div className="pub-meta">
        <p>
          <strong>Author:</strong> {author}
        </p>
        <p>
          <strong>Source:</strong> {source}
        </p>
        <p>
          <strong>Date:</strong> {date}
        </p>
      </div>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="pub-link"
      >
        Read More
      </a>
    </div>
  );
};

export default PublicationCard;
