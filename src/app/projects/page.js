import "../styles/projects.css";

export default function Projects() {
  return (
    <section className="projects-section">
      <div className="projects-container">
        <h1>My Projects</h1>
        <p className="intro-text">
          Here are some of the projects I’ve worked on. More coming soon 🚀
        </p>

        <div className="projects-grid">
          <div className="project-card">
            <h2>Project 1</h2>
            <p>A cool web app built using Next.js and CSS.</p>
          </div>
          <div className="project-card">
            <h2>Project 2</h2>
            <p>Some ethical hacking practice project.</p>
          </div>
          <div className="project-card">
            <h2>Project 3</h2>
            <p>Another creative coding project.</p>
          </div>
          <div className="project-card">
            <h2>Project 4</h2>
            <p>More projects will be added soon!</p>
          </div>
        </div>
      </div>

      <p className="deploying-text">⚡ All Projects Deploying Soon...</p>
    </section>
  );
}
