import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo-container">
        <div className="logo-icon">&lt;/&gt;</div>
        <h2 className="logo">Pavan</h2>
      </div>

      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

    </nav>
  );
}