import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      <header>
        <h1>Kolla Nishitha</h1>
        <p>Frontend Developer | 2400031976</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          I am a passionate web developer who loves building responsive and
          user-friendly websites.
        </p>
      </section>

      <section className="projects">
        <h2>My Projects</h2>
        <div className="project-container">
          <div className="project">Project 1</div>
          <div className="project">Project 2</div>
          <div className="project">Project 3</div>
        </div>
      </section>

      <footer>
        <p>© 2025 Your Name. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
