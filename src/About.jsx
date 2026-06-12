import { personal } from "./data/content";

function About() {
  const skillCategories = [
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "database", label: "Database" },
    { key: "devops", label: "DevOps & Deployment" },
    { key: "concepts", label: "Concepts" },
    { key: "tools", label: "Tools" }
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="about-summary">{personal.summary}</p>

        <div className="skills-section">
          <h3 className="skills-title">Technical Skills</h3>
          <div className="skills-grid">
            {skillCategories.map(({ key, label }) => {
              const items = personal.skills[key];
              if (!items || items.length === 0) return null;
              return (
                <div key={key} className="skill-card">
                  <h4>{label}</h4>
                  <div className="skill-tags">
                    {items.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
