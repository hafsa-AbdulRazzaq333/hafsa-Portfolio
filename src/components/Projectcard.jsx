import React from 'react'
import "./Projectcard.css"

const Projectcard = (props) => {
  return (
    <div className='projcard-container'>
        <div className="project-card">
            <img src={props.src} alt="" />
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </div>
    </div>
  )
}

export default Projectcard