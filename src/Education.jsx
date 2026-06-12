import { FaGraduationCap, FaCertificate } from "react-icons/fa";
import { education, certifications } from "./data/content";

function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <h2 className="section-title">Education & Certifications</h2>
        
        <div className="education-timeline">
          {education.map((edu, idx) => (
            <div key={idx} className="education-card">
              <div className="education-header">
                <div className="education-icon-wrapper">
                  <FaGraduationCap />
                </div>
                <div className="education-header-text">
                  <h3>{edu.degree}</h3>
                  <p className="school-name">{edu.school}</p>
                </div>
                <span className="education-date">{edu.period}</span>
              </div>
              <ul className="education-details">
                {edu.details.map((detail, dIdx) => (
                  <li key={dIdx}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {certifications && certifications.length > 0 && (
          <div className="certifications-section">
            <h3 className="certifications-title">Certifications</h3>
            <ul className="certifications-list">
              {certifications.map((cert, idx) => (
                <li key={idx} className="certification-item">
                  <FaCertificate className="cert-icon" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default Education;
