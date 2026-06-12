import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";
import { personal } from "./data/content";

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>

        <ul className="contact-list">
          <li>
            <FaEnvelope />
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
          </li>
          <li>
            <FaPhone />
            <a href={`tel:${personal.phone}`}>{personal.phone}</a>
          </li>
          <li>
            <FaGithub />
            <a href={personal.github} target="_blank" rel="noopener noreferrer">
              github.com/Logith24
            </a>
          </li>
          <li>
            <FaLinkedin />
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Contact;
