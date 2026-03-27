import React from "react";
import "./Services.css";

function Services() {
  return (
    <div className="services">
      <h1>Our Services</h1>

      <div className="services-container">
        <div className="service-card">
          <h3>Bridal Makeup</h3>
          <p>Professional bridal makeup for your special day</p>
        </div>

        <div className="service-card">
          <h3>Gele Styling</h3>
          <p>Elegant gele styles for all occasions</p>
        </div>

        <div className="service-card">
          <h3>Facials</h3>
          <p>Refreshing facial treatments for glowing skin</p>
        </div>

        <div className="service-card">
          <h3>Hair Styling</h3>
          <p>Stylish and modern hair designs</p>
        </div>
      </div>
    </div>
  );
}

export default Services;