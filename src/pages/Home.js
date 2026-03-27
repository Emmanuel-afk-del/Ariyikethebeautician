import React from "react";
import "./Home.css";
import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";

function Home() {
  return (
    <>
      <div className="hero">
        <div className="hero-content">
          <h1>Enhancing Your Natural Beauty 💄</h1>
          <p>Professional makeup and beauty services for every occasion</p>
                    <a href="https://instagram.com/ariyikethebeautician"
            target="_blank"
            rel="noopener noreferrer">
            <button className="hero-btn">Book Now</button>
          </a>
        </div>
      </div>
    </>
  );
}

export default Home;
