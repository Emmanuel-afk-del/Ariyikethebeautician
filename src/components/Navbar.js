import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";


function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="navbar">
      <h2 className="logo">Ariyikethebeautician.</h2>

      <div className="menu-container">
        <button className="menu-btn" onClick={toggleMenu}>
          Menu
        </button>
        {isMenuOpen && (
          <ul className="nav-links dropdown">
            <li>
              <Link to="/" onClick={toggleMenu}>Home</Link>
            </li>
            <li>
              <Link to="/services" onClick={toggleMenu}>Services</Link>
            </li>
            <li>
              <Link to="/gallery" onClick={toggleMenu}>Gallery</Link>
            </li>
            <li>
              <Link to="/contact" onClick={toggleMenu}>Contact</Link>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}

export default Navbar;
