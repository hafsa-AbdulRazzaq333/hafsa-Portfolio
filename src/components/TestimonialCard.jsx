import React from "react";
import "./TestimonialCard.css"
import { Quote } from "lucide-react"; // quote icon for testimonial look

const TestimonialCard = ({ name, role, feedback, image }) => {
  return (
    <div className="testimonial-card">
      <Quote className="quote-icon" />
      <p className="testimonial-feedback">"{feedback}"</p>
      <div className="testimonial-footer">
        <img src={image} alt={name} className="testimonial-img" />
        <div>
          <h4 className="testimonial-name">{name}</h4>
          <p className="testimonial-role">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
