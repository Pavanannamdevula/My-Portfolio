import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="contact">

      <h2>Contact</h2>
      <p className="contact-text">
        Feel free to reach out through any platform.
      </p>

      <div className="contact-icons">

        {/* EMAIL */}

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=pavananamdevula9@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="contact-icon"
        >
          <FaEnvelope />
          <span>Email</span>
        </a>



        {/* GITHUB */}

        <a
          href="https://github.com/Pavanannamdevula"
          target="_blank"
          rel="noreferrer"
          className="contact-icon"
        >
          <FaGithub />
          <span>GitHub</span>
        </a>

        {/* LINKEDIN */}

        <a
          href="https://www.linkedin.com/in/pavan-anamdevula-b9573a2b7/"
          target="_blank"
          rel="noreferrer"
          className="contact-icon"
        >
          <FaLinkedin />
          <span>LinkedIn</span>
        </a>

      </div>

    </section>
  );
}
