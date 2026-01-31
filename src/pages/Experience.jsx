import React from "react";
import "./Experience.css";
import InternshipCard from "../components/InternshipCard";

const Experience = () => {
  return (
    <div className="exp-container">
      <section className="section brief-section">
        <div className="briefing">
          <p>
            Every experience has been a step toward growth — from small tasks to
            impactful projects, each added to my learning curve.
          </p>
        </div>
        <div className="btns">
          <a href="#interns">
            <button className="edu-btn">🎓 My Internships</button>
          </a>
          <a href="#jobs">
            <button className="edu-btn">💼 My Jobs</button>
          </a>
          <a href="#volunteer">
            <button className="edu-btn">🤝 My Volunteer Work</button>
          </a>
        </div>
      </section>
      <section className="section" id="interns">
        <div className="section-title">My Internships</div>
        <div className="intern-container">
          <InternshipCard
            role="Frontend Developer Intern"
            company="Kanasu Events"
            duration="Jun 2024 – Aug 2024"
            location="Wazirabad, PK"
            description="Worked on responsive UI components, improved accessibility, and integrated APIs for event listings."
          />

          <InternshipCard
            role="Full-Stack Web Developer Intern"
            company="Free Code Camp"
            duration="Jan 2023 – Mar 2023"
            location="Lahore, PK"
            description="Assisted in developing dashboards and implemented frontend features with React and Tailwind."
          />
        </div>
      </section>
      <section className="section" id="jobs">
        <div className="section-title">My Jobs</div>
        <div className="intern-container">
          <InternshipCard
            role="Frontend Developer"
            company="Tech Solutions"
            duration="Sep 2023 – Present"
            location="Lahore, PK"
            description="Building and maintaining responsive web applications, collaborating with cross-functional teams, and optimizing UI performance."
          />

          <InternshipCard
            role="Junior Web Developer"
            company="Creative Softwares"
            duration="Apr 2022 – Aug 2023"
            location="Islamabad, PK"
            description="Worked on client projects using React and Node.js, fixed bugs, and assisted in deploying full-stack applications."
          />
        </div>
      </section>
      <section className="section" id="volunteer">
        <div className="section-title">My Volunteers</div>
        <div className="intern-container">
          <InternshipCard
            role="Community Event Organizer"
            company="GDG Wazirabad"
            duration="Mar 2023 – Dec 2023"
            location="Wazirabad, PK"
            description="Organized tech events, collaborated with speakers, and supported learners by arranging hands-on coding sessions."
          />

          <InternshipCard
            role="Open Source Contributor"
            company="Hacktoberfest"
            duration="Oct 2022"
            location="Remote"
            description="Contributed to open-source projects by fixing bugs, improving documentation, and mentoring beginners."
          />
        </div>
      </section>
    </div>
  );
};

export default Experience;
