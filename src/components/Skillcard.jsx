import React from "react";
import "./Skillcard.css";

const Skillcard = (props) => {
  return (
    <div className="skillcard-container">
      <div className="card">
        <img src={props.src} alt="pic" className="card-img" />
        <h3 className="title">{props.title}</h3>
        {/* <p className="desc">{props.description}</p> */}
      </div>
    </div>
  );
};

export default Skillcard;
