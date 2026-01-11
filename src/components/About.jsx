import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faRocket, faUsers, faCode } from '@fortawesome/free-solid-svg-icons';

export default function About({ handleScrollTo }) {
  const qualities = [
    {
      icon: faLightbulb,
      title: "Créativité",
      description: "Conception de solutions innovantes et adaptées aux besoins"
    },
    {
      icon: faRocket,
      title: "Rigueur",
      description: "Code propre, documenté et respectant les bonnes pratiques"
    },
    {
      icon: faUsers,
      title: "Collaboration",
      description: "Travail d'équipe efficace et communication transparente"
    },
    {
      icon: faCode,
      title: "Adaptabilité",
      description: "Apprentissage rapide de nouvelles technologies et méthodologies"
    }
  ];

  const languages = [
    { name: "Français", level: "C1"},
    { name: "Arabe", level: "Langue maternelle"},
    { name: "Espagnol", level: "Langue natale"},
    { name: "Anglais", level: "B2 - Professionnel"}
  ];

  return (
    <section id="about" className="section">
      <div className="section-header">
        <span className="section-badge">Qui suis-je ?</span>
        <h2 className="section-title">À propos de moi</h2>
        <p className="section-subtitle">
          Développeur passionné avec une solide formation technique et une approche orientée résultats
        </p>
      </div>

      <div className="about-container">
        {/* Présentation principale */}
        <div className="about-main">
          <div className="about-text">
            <h3>Mon parcours</h3>
            <p>
              Actuellement en <strong>pré-MSc Informatique (Bac+3)</strong>, je me spécialise dans le développement web full-stack avec une forte appétence pour les technologies modernes et les architectures cloud.
            </p>
            <p>
              Mon objectif ? Intégrer une entreprise innovante en <strong>alternance dès janvier 2026</strong> pour contribuer à des projets IT ambitieux combinant support technique, traitement de données et optimisation d'outils internes.
            </p>
            <p>
              Fort d'une expérience variée allant du développement d'applications web complètes à l'instrumentation scientifique avec LabVIEW, j'ai développé une <strong>grande capacité d'adaptation</strong> et un sens aigu des responsabilités dans la gestion de missions techniques.
            </p>

            <div className="about-cta">
              <button className="btn-primary" onClick={() => handleScrollTo("projects")}>
                <i className="fas fa-folder-open"></i>
                <span>Découvrir mes projets</span>
              </button>
              <button className="btn-outline" onClick={() => handleScrollTo("contact")}>
                <i className="fas fa-envelope"></i>
                <span>Discutons ensemble</span>
              </button>
            </div>
          </div>

          {/* Qualités */}
          <div className="qualities-grid">
            {qualities.map((quality, index) => (
              <div key={index} className="quality-card">
                <div className="quality-icon">
                  <FontAwesomeIcon icon={quality.icon} />
                </div>
                <h4>{quality.title}</h4>
                <p>{quality.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar - Langues & Formation */}
        <aside className="about-sidebar">
          {/* Langues */}
          <div className="info-card">
            <div className="info-card-header">
              <i className="fas fa-globe"></i>
              <h3>Langues parlées</h3>
            </div>
            <ul className="languages-list">
              {languages.map((lang, index) => (
                <li key={index} className="language-item">
                  <span className="language-flag">{lang.flag}</span>
                  <div className="language-info">
                    <strong>{lang.name}</strong>
                    <span className="language-level">{lang.level}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Formation */}
          <div className="info-card">
            <div className="info-card-header">
              <i className="fas fa-graduation-cap"></i>
              <h3>Formation</h3>
            </div>
            <div className="education-timeline">
              <div className="education-item">
                <div className="education-year">2025 - 2028</div>
                <div className="education-content">
                  <strong>MSc Informatique</strong>
                  <p>Spécialisation développement web, data & IA</p>
                </div>
              </div>
              <div className="education-item">
                <div className="education-year">2022 - 2025</div>
                <div className="education-content">
                  <strong>Licence Physique</strong>
                  <p>Fondamentaux liées aux sciences physiques</p>
                </div>
              </div>
            </div>
          </div>

          {/* Centres d'intérêt */}
          <div className="info-card">
            <div className="info-card-header">
              <i className="fas fa-heart"></i>
              <h3>Centres d'intérêt</h3>
            </div>
            <div className="interests-tags">
<span className="interest-tag">
                <i className="fas fa-tv"></i> Animés
              </span>
              <span className="interest-tag">
                <i className="fas fa-gamepad"></i> Gaming
              </span>
              <span className="interest-tag">
                <i className="fas fa-plane"></i> Voyage
              </span>
              <span className="interest-tag">
                <i className="fas fa-futbol"></i> Football
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}