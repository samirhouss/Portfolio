import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faEnvelope, faPhone, faLocationDot, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import samirImg from "../assets/samir.png";
import cvPdf from "../assets/cv.pdf";

export default function Hero({ handleScrollTo }) {
  return (
    <section id="hero" className="section hero">
      <div className="hero-background">
        <div className="hero-shape shape-1"></div>
        <div className="hero-shape shape-2"></div>
        <div className="hero-shape shape-3"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <FontAwesomeIcon icon={faGraduationCap} />
            <span>Étudiant en pré-MSc Informatique</span>
          </div>
          
          <h1 className="hero-title">
            Samir Houssaini
            <span className="gradient-text">Développeur Full-Stack</span>
          </h1>
          
          <p className="hero-description">
            Passionné par le développement web et les technologies modernes, je conçois des solutions numériques innovantes et performantes. Actuellement en recherche d'alternance pour janvier 2026 afin de mettre mes compétences au service de projets ambitieux.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => handleScrollTo("contact")}>
              <FontAwesomeIcon icon={faPaperPlane} />
              <span>Me contacter</span>
            </button>

            <a href={cvPdf} className="btn-secondary" download>
              <i className="fas fa-download"></i>
              <span>Télécharger mon CV</span>
            </a>
          </div>

          {/* Informations de contact */}
          <div className="contact-info">
            <a href="mailto:samir.hssn84@gmail.com" className="contact-item">
              <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
              <span>samir.hssn84@gmail.com</span>
            </a>
            <div className="contact-item">
              <FontAwesomeIcon icon={faPhone} className="contact-icon" />
              <span>+33 6 03 95 66 21</span>
            </div>
            <div className="contact-item">
              <FontAwesomeIcon icon={faLocationDot} className="contact-icon" />
              <span>Lyon, France</span>
            </div>
          </div>
        </div>

        <div className="hero-avatar">
          <div className="avatar-wrapper">
            <img src={samirImg} alt="Samir Houssaini - Développeur Full-Stack" />
            <div className="avatar-decoration"></div>
          </div>
          
          {/* Stats rapides */}
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">3+</span>
              <span className="stat-label">Ans d'études</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Technologies</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5+</span>
              <span className="stat-label">Projets réalisés</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="scroll-indicator" onClick={() => handleScrollTo("about")}>
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Découvrir</span>
      </div>
    </section>
  );
}