import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "./data/content";

function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-desc">A showcase of full-stack and front-end web applications.</p>

        <div className="projects-grid">
          {projects.map((proj, idx) => (
            <div key={idx} className="project-card">
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
              <div className="project-links">
                {proj.github && (
                  <a
                    href={proj.github}
                    className="project-btn github-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                {proj.url && (
                  <a
                    href={proj.url}
                    className="project-btn demo-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
