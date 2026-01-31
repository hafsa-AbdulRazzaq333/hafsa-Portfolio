import React from "react";
import "./Educationcard.css"

const Educationcard = ({type,institute,city,degree,duration,description}) => {
  return (
    <div className="edu-cards">
      <h3 className="edu-type">{type}</h3>
      <p className="edu-institute"><strong>Institute:</strong>{institute}</p>
      <p className="edu-city"><strong>City:</strong>{city}</p>
      <p className="edu-degree"><strong>Degree:</strong>{degree}</p>
      <p className="edu-duration"><strong>Duration:</strong>{duration}</p>
      <p className="edu-description"><strong>Description:</strong>{description}</p>
    </div>
  );
};

export default Educationcard;
