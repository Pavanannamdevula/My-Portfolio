import React from "react";

export default function Github() {
  return (
    <section id="github" className="github">

      <h2>GitHub Activity</h2>

      <div className="github-container">

        <img
          src="https://github-readme-stats.vercel.app/api?username=Pavanannamdevula&show_icons=true&theme=tokyonight&hide_border=true"
          alt="GitHub Stats"
        />

        <img
          src="https://github-readme-stats.vercel.app/api/top-langs/?username=Pavanannamdevula&layout=compact&theme=tokyonight&hide_border=true"
          alt="Top Languages"
        />

      </div>

      <div className="github-graph">

        <img
          src="https://github-readme-activity-graph.vercel.app/graph?username=Pavanannamdevula&theme=tokyo-night&hide_border=true"
          alt="Contribution Graph"
        />

      </div>

    </section>
  );
}