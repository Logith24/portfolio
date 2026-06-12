import { Link } from "react-scroll";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personal } from "./data/content";

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <p className="hero-greeting">Hello, I&apos;m</p>
        <h1 className="hero-name">{personal.name}</h1>
        <h2 className="hero-title">{personal.title}</h2>
        <p className="hero-tagline">{personal.tagline}</p>

        <div className="hero-socials">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub /> GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </div>

        <Link to="contact" smooth duration={400} offset={-64} className="btn">
          Contact Me
        </Link>
      </div>
    </section>
  );
}

export default Hero;
