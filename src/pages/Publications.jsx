import React from "react";
import "./Publications.css";
import PublicationCard from "../components/PublicationCard";
import TestimonialCard from "../components/TestimonialCard";

const Publications = () => {
  return (
    <div>
      <section className="section brief-section">
        <div className="briefing">
          <p>
            Words have the power to shape perspectives — here is a showcase of
            my publications and writings that highlight curiosity, creativity,
            and knowledge-sharing.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="section-title">My Publications</div>
        <div className="pub-container">
          <PublicationCard
            title="Exploring the Future of Artificial Intelligence"
            author="Hafsa A. Razaq"
            source="International Journal of Computer Science"
            date="March 2024"
            link="#"
          />
          <PublicationCard
            title="A Study on Web Development Trends 2025"
            author="Hafsa A. Razaq"
            source="Tech Innovators Conference"
            date="July 2024"
            link="#"
          />
          <PublicationCard
            title="Database Optimization Techniques"
            author="Hafsa A. Razaq"
            source="Software Engineering Review"
            date="November 2023"
            link="#"
          />
        </div>
      </section>
      <section className="section">
        <div className="section-title">Testimonials</div>
        <div className="test-container">
          <TestimonialCard
            name="Sarah Khan"
            role="Software Engineer"
            feedback="Working with Hafsa was an amazing experience. Her designs are elegant, modern, and user-friendly."
            image="https://i.pravatar.cc/100?img=47" // Female avatar
          />

          <TestimonialCard
            name="Ali Raza"
            role="Project Manager"
            feedback="She brings creativity and professionalism to every project. Highly recommended!"
            image="https://i.pravatar.cc/100?img=12" // Male avatar
          />

          <TestimonialCard
            name="Maria Ahmed"
            role="UI/UX Designer"
            feedback="Hafsa’s attention to detail and ability to blend creativity with functionality really impressed me."
            image="https://i.pravatar.cc/100?img=49" // Female avatar
          />

          <TestimonialCard
            name="Usman Malik"
            role="Full Stack Developer"
            feedback="She collaborates well with teams and ensures projects are delivered with quality and style."
            image="https://i.pravatar.cc/100?img=14" // Male avatar
          />

          <TestimonialCard
            name="Zainab Ali"
            role="Content Strategist"
            feedback="Her portfolio reflects professionalism and creativity. Hafsa always delivers beyond expectations."
            image="https://i.pravatar.cc/100?img=24" // Female avatar
          />
        </div>
      </section>
    </div>
  );
};

export default Publications;
