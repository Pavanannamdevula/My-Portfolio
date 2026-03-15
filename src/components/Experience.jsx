import React from "react";

export default function Experience() {
  return (
    <section id="experience" className="experience">

      <h2>Experience</h2>

      {/* AI ML Internship */}

      <div className="exp-card">

        <h3>AI / ML Intern</h3>

        <p><b>Company:</b> Embrizon Technologies</p>

        <p><b>Duration:</b> Sep 2024 – Nov 2024</p>

        <p>
          Worked on machine learning models using Python and ML libraries.
          Performed data preprocessing, model training and performance
          evaluation on real world datasets.
        </p>

      </div>


      {/* Full Stack Internship */}

      <div className="exp-card">

        <h3>Full Stack Developer Intern</h3>

        <p><b>Project:</b> AI Powered Smart Habit Task Planner</p>

        <p><b>Duration:</b> Jun 2025 – Sep 2025</p>

        <p>
          Developed a full stack web application using React, Node.js,
          Express and MongoDB. Integrated AI APIs to analyze user habits
          and generate personalized productivity suggestions.
        </p>

      </div>

    </section>
  );
}