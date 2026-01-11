import React from "react";

export default function Footer({ handleScrollTo }) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { id: "about", label: "À propos" },
    { id: "experience", label: "Expérience" },
    { id: "skills", label: "Compétences" },
    { id: "projects", label: "Projets" },
    { id: "contact", label: "Contact" }
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/samir-houssaini-9a920a2b4/",
      icon: "fab fa-linkedin",
      color: "#0A66C2"
    },
    {
      name: "GitHub",
      url: "https://github.com/samirhouss",
      icon: "fab fa-github",
      color: "#181717"
    },
    {
      name: "Email",
      url: "mailto:samir.hssn84@gmail.com",
      icon: "fas fa-envelope",
      color: "#EA4335"
    }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Brand & Description */}
        <div className="footer-brand">
          <h3 className="footer-logo">Samir Houssaini</h3>
          <p className="footer-tagline">
            Développeur Full-Stack passionné par la création de solutions web innovantes et performantes.
          </p>
          <p className="footer-status">
            <i className="fas fa-circle status-indicator"></i>
            <span>Disponible pour une alternance dès janvier 2026</span>
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4 className="footer-title">Navigation</h4>
          <nav className="footer-links">
            {footerLinks.map((link) => (
              <a
                key={link.id}
                onClick={() => handleScrollTo(link.id)}
                className="footer-link"
                role="button"
                tabIndex={0}
              >
                <i className="fas fa-chevron-right"></i>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4 className="footer-title">Contact</h4>
          <div className="footer-contact">
            <a href="mailto:samir.hssn84@gmail.com" className="footer-contact-item">
              <i className="fas fa-envelope"></i>
              <span>samir.hssn84@gmail.com</span>
            </a>
            <a href="tel:+33603956621" className="footer-contact-item">
              <i className="fas fa-phone"></i>
              <span>+33 6 03 95 66 21</span>
            </a>
            <div className="footer-contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>Lyon, France</span>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="footer-section">
          <h4 className="footer-title">Réseaux sociaux</h4>
          <div className="footer-social">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label={social.name}
                style={{ '--social-color': social.color }}
              >
                <i className={social.icon}></i>
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="footer-copyright">
            <i className="far fa-copyright"></i>
            <span>{currentYear} Samir Houssaini. Tous droits réservés.</span>
          </p>
          
          <div className="footer-meta">
            <span className="footer-meta-item">
              <i className="fas fa-code"></i>
              <span>Développé avec React</span>
            </span>
            <span className="footer-meta-item">
              <i className="fas fa-heart"></i>
              <span>Fait avec passion</span>
            </span>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      <button 
        className="back-to-top"
        onClick={() => handleScrollTo("hero")}
        aria-label="Retour en haut"
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </footer>
  );
}