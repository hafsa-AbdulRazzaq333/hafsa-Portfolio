import React from 'react'
import "./Certificationcard.css"

const Certificationcard = ({ title, platform, year, description,link}) => {
  return (
    <div className="cert-card">
      <h3 className="cert-title">{title}</h3>
      <p className="cert-platform"><strong>Platform:</strong>  {platform}</p>
      <p className="cert-year"><strong>Year:</strong>  {year}</p>
      <p className="cert-desc"><strong>Description:</strong>  {description}</p>

      {link && (
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="cert-link"
        >
          View Certificate
        </a>
      )}
    </div>
  )
}

export default Certificationcard