import React from "react";
import "./InternshipCard.css";

export default function InternshipCard({ 
  role, company, duration, location, description 
}) {
  return (
    <div className="internship-card">
      <div className="role"><strong>Role:   </strong>{role}</div>
      <div className="company"><strong>Company:   </strong>
        {company} • <span>{location}</span>
      </div>
      <div className="duration"><strong>Duration:   </strong>{duration}</div>
      <div className="description"><strong>Description:   </strong>{description}</div>
    </div>
  );
}
