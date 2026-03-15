import React from "react";

const skills = [
    "C",
  "Java",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Docker"
];

export default function Skills() {
  return (
    <section id="skills" className="skills">

      <h2>Skills</h2>

      <div className="skill-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            {skill}
          </div>
        ))}
      </div>

    </section>
  );
}