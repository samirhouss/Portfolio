import React from "react";
import samirImg from "../assets/samir.png";
import cvPdf from "../assets/cv.pdf";
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Header({ mobileOpen, setMobileOpen, handleScrollTo, scrolled }) {
  const navItems = [
    { id: "about", label: "À propos" },
    { id: "experience", label: "Expérience" },
    { id: "skills", label: "Compétences" },
    { id: "projects", label: "Projets" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="container-header">
        {/* Brand */}
        <a className="brand-link" onClick={() => handleScrollTo("hero")} role="button" tabIndex={0}>
          <img src={samirImg} alt="Photo de profil Samir Houssaini" className="avatar" />
          <span className="brand">Samir Houssaini</span>
        </a>

        {/* Navigation desktop */}
        <nav className="nav-desktop" aria-label="Navigation principale">
          {navItems.map((item) => (
            <a 
              key={item.id}
              className="nav-link" 
              onClick={() => handleScrollTo(item.id)}
              role="button"
              tabIndex={0}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions desktop */}
        <div className="header-actions">
          <a href={cvPdf} download className="btn-download" aria-label="Télécharger mon CV">
            <i className="fas fa-download"></i>
            <span>CV</span>
          </a>
          
          <a
            href="https://www.linkedin.com/in/samir-houssaini-9a920a2b4/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link linkedin"
            aria-label="Profil LinkedIn"
          >
            <i className="fab fa-linkedin"></i>
          </a>

          <a
            href="https://github.com/samirhouss"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link github"
            aria-label="Profil GitHub"
          >
            <i className="fab fa-github"></i>
          </a>
        </div>

        {/* Burger menu mobile */}
        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu de navigation"
          aria-expanded={mobileOpen}
        >
          <i className={`fa-solid ${mobileOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Menu mobile */}
      {mobileOpen && (
        <div className="mobile-menu" role="navigation" aria-label="Menu mobile">
          {navItems.map((item) => (
            <a 
              key={item.id}
              className="nav-link-mobile" 
              onClick={() => handleScrollTo(item.id)}
              role="button"
              tabIndex={0}
            >
              {item.label}
            </a>
          ))}
          
          <div className="mobile-menu-divider"></div>
          
          <a href={cvPdf} download className="btn-mobile">
            <i className="fas fa-download"></i> Télécharger CV
          </a>
          
          <div className="mobile-social">
            <a
              href="https://www.linkedin.com/in/samir-houssaini-9a920a2b4/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link-mobile linkedin"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin"></i>
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/samirhouss"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link-mobile github"
              aria-label="GitHub"
            >
              <i className="fab fa-github"></i>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}