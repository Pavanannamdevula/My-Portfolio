import React from "react";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="hero">

      <h1>Hi, I'm Pavan 👋</h1>

      <h2>
        <TypeAnimation
          sequence={[
            "Full Stack Developer",
            2000,
            "React Developer",
            2000
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
        />
      </h2>

      <p>
        I build modern web applications using React, Node.js and scalable backend systems.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn">View Projects</a>
        <a href="#contact" className="btn-outline">Contact</a>
      </div>

    </section>
  );
}