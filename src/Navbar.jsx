import { useState } from "react";
import { Link } from "react-scroll";
import { navLinks, personal } from "./data/content";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container">
        <Link
          to="hero"
          smooth
          duration={400}
          className="navbar-logo"
          onClick={closeMenu}
        >
          {personal.name}
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`navbar-links${menuOpen ? " open" : ""}`}>
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <Link
                to={id}
                smooth
                duration={400}
                offset={-64}
                onClick={closeMenu}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
