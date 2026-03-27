import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-section">
      <div className="contact-container" id="contact">
        <div className="contact-text">
          <h2>Book Your Appointment</h2>
          <p>
            Let us bring out your beauty for any occasion. Reach out today and
            let’s get you glowing ✨
          </p>
        </div>

        <div className="contact-cards">
          <a
            href="https://wa.me/2347067934972?text=Hi%20Ariyike%2C%20I%20want%20to%20book%20an%20appointment"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card whatsapp"
          >
            <span>💬</span>
            <h3>WhatsApp</h3>
            <p>Chat with us instantly</p>
          </a>

          <a
            href="https://instagram.com/ariyikethebeautician"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card instagram"
          >
            <span>📸</span>
            <h3>Instagram</h3>
            <p>View our latest work</p>
          </a>

          <a
            href="mailto:ariyikethebeautician@gmail.com"
            className="contact-card gmail"
          >
            <span>✉️</span>
            <h3>Email</h3>
            <p>Send us a message</p>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
