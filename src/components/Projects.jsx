import React from "react";

const projects = [
  {
    title: "AI Habit Planner",
    desc: "AI powered task planner that analyzes habits and gives productivity suggestions.",
    tech: "React, Node.js, MongoDB",
    github: "https://github.com/Pavanannamdevula"
  },
  {
    title: "CollabSphere",
    desc: "Real time collaboration platform with chat and task management.",
    tech: "React, Socket.io, Express",
    github: "https://github.com/Pavanannamdevula"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="projects">

      <h2>Projects</h2>

      <div className="project-grid">

        {projects.map((p, i) => (

          <div className="project-card" key={i}>

            <h3>{p.title}</h3>

            <p>{p.desc}</p>

            <p><b>Tech:</b> {p.tech}</p>

            <div className="project-buttons">

              <a 
                href={p.github} 
                target="_blank" 
                rel="noreferrer"
              >
                View Code
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}