import React from "react";
import "./Contactsection.css";

const Contactsection = () => {
  return (
    <div className="section" id="contact">
      <h2 className="section-title">Contact me</h2>
      <div className="contact-container">
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit" className="btn-submit">
            Send Message
          </button>
        </form>

        <div className="contact-info">
          <h3>Get In Touch</h3>
          <div className="info-item">
            <i className="fas fa-envelope"></i>
            <div>
              <strong>Email</strong>
              <p>yourmail@gmail.com</p>
            </div>
          </div>

          <div className="info-item">
            <i className="fas fa-phone-alt"></i>
            <div>
              <strong>Phone</strong>
              <p>+92 123 4567890</p>
            </div>
          </div>

          <div className="info-item">
            <i className="fas fa-map-marker-alt"></i>
            <div>
              <strong>Location</strong>
              <p>Pakistan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contactsection;
