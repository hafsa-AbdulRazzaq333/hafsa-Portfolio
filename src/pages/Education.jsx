import React from "react";
import "./Education.css";
import Educationcard from "../components/Educationcard";
import Certificationcard from "../components/Certificationcard";
import AchievementCard from "../components/AchievementCard";

const Education = () => {
  return (
    <div className="edu-container">
      <section className="section brief-section">
        <div className="briefing">
          <p>
            A glimpse of my academic background and the milestones that
            contributed to my personal and professional growth.
          </p>
        </div>
        <div className="btns">
          <a href="#formedu">
            <button className="edu-btn">🎓 Formal Education</button>
          </a>
          <a href="#certfs">
            <button className="edu-btn">📜 Certifications</button>
          </a>
          <a href="#achvs">
            <button className="edu-btn">🏆 Achievements</button>
          </a>
        </div>
      </section>
      <section className="section">
        <h2 className="section-title" id="formedu">Formal Education</h2>
        <div className="card-container">
          <Educationcard
            type="MATRICULATION"
            institute="Dar-e-Arqam"
            city="Wazirabad"
            degree="Matric"
            duration="2019-2021"
            description="Completed my Matriculation with a strong academic record, building a solid foundation in science and general subjects."
          />
          <Educationcard
            type="INTERMEDIATE"
            institute="Punjab Group of Colleges"
            city="Wazirabad"
            degree="Intermediate (ICS)"
            duration="2021-2023"
            description="Completed Intermediate in Computer Science (ICS), where I studied subjects like Mathematics, Computer, and Physics, enhancing logical and analytical thinking."
          />
          <Educationcard
            type="BACHELOR'S"
            institute="University of Gujrat"
            city="Gujrat"
            degree="BS Computer Science"
            duration="2023-2027"
            description="Currently pursuing a Bachelor's in Computer Science, gaining knowledge in programming, software development, and modern technologies."
          />
        </div>
      </section>
      <section className="section" id="certfs">
        <div className="section-title">Certifications</div>
        <div className="brief-overview"></div>
        <div className="card-container">
          <Certificationcard
            title="Responsive Web Design"
            platform="freeCodeCamp"
            year="2024"
            description="Focused on mastering HTML5, modern CSS techniques, and building responsive layouts for different devices."
            link="https://www.freecodecamp.org/certification/yourusername/responsive-web-design"
          />

          <Certificationcard
            title="JavaScript Algorithms and Data Structures"
            platform="freeCodeCamp"
            year="2024"
            description="Learned JavaScript fundamentals, ES6 features, problem solving with algorithms, and practical coding challenges."
            link="https://www.freecodecamp.org/certification/yourusername/javascript-algorithms-and-data-structures"
          />

          <Certificationcard
            title="Front-End Development Course"
            platform="DigiSkills"
            year="2023"
            description="Explored HTML, CSS, and JavaScript in depth while building small interactive projects to strengthen front-end skills."
            link="https://www.digiskills.pk/certificates/yourusername/frontend-development"
          />
        </div>
      </section>
      <section className="section">
        <div className="section-title" id="achvs">Achievements</div>
        <div className="card-container">
          {/* <AchievementCard/> */}
          <AchievementCard
            title="Hackathon Winner"
            year="2024"
            description="Secured 1st place in a 48-hour national hackathon by building an AI-powered web solution."
          />

          <AchievementCard
            title="Top Student Award"
            year="2023"
            description="Recognized among the top 5% students for consistent academic performance and leadership."
          />

          <AchievementCard
            title="Web Design Competition"
            year="2022"
            description="Achieved runner-up position in an inter-university web design challenge."
          />
        </div>
      </section>
    </div>
  );
};

export default Education;
