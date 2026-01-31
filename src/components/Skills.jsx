import React from 'react'
import "./Skills.css"
import Skillcard from './Skillcard'

const Skills = () => {
  return (
    <section className="section">
      <h2 className="section-title">My Skills</h2>
      <div className='skill-cards'>
          <Skillcard title="HTML" src="./images/html.svg" />
          <Skillcard title="CSS" src="./images/css.svg" />
          <Skillcard title="JAVASCRIPT" src="./images/javascript.svg" />
          <Skillcard title="TAILWIND CSS" src="./images/tailwind.svg" />
          <Skillcard title="REACT JS" src="./images/react.svg" />
      </div>
    </section>
  )
}

export default Skills