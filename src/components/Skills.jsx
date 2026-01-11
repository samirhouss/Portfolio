import React, { useState } from "react";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [techHover, setTechHover] = useState("");

  const skillCategories = [
    { id: 'all', label: 'Toutes', icon: 'fa-th' },
    { id: 'frontend', label: 'Front-End', icon: 'fa-palette' },
    { id: 'backend', label: 'Back-End', icon: 'fa-server' },
    { id: 'database', label: 'Base de données', icon: 'fa-database' },
    { id: 'tools', label: 'Outils', icon: 'fa-tools' }
  ];

  const techItems = [
    {
      name: "HTML5",
      category: "frontend",
      level: 90,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      description: "Structuration sémantique et accessibilité web"
    },
    {
      name: "CSS3",
      category: "frontend",
      level: 85,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      description: "Styles modernes, animations et responsive design"
    },
    {
      name: "JavaScript",
      category: "frontend",
      level: 85,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      description: "ES6+, DOM manipulation et programmation asynchrone"
    },
    {
      name: "React",
      category: "frontend",
      level: 80,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      description: "Hooks, Context API et développement de composants"
    },
    {
      name: "Angular",
      category: "frontend",
      level: 70,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
      description: "Framework complet pour applications web d'entreprise"
    },
    {
      name: "Python",
      category: "backend",
      level: 80,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      description: "Scripts, automatisation et traitement de données"
    },
    {
      name: "PHP",
      category: "backend",
      level: 75,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      description: "Développement backend et création d'API REST"
    },
    {
      name: "Java",
      category: "backend",
      level: 70,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      description: "Programmation orientée objet et applications robustes"
    },
    {
      name: "Node.js",
      category: "backend",
      level: 75,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      description: "Serveurs JavaScript et applications temps réel"
    },
    {
      name: "MySQL",
      category: "database",
      level: 80,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      description: "Conception de schémas et requêtes optimisées"
    },
    {
      name: "MongoDB",
      category: "database",
      level: 65,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      description: "Base de données NoSQL et modélisation de documents"
    },
    {
      name: "Snowflake",
      category: "database",
      level: 60,
      src: "https://2679069.fs1.hubspotusercontent-na1.net/hubfs/2679069/SNOW-35164165.png",
      description: "Data warehouse cloud et analyse de données"
    },
    {
      name: "Git",
      category: "tools",
      level: 85,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      description: "Versionning, branches et collaboration en équipe"
    },
    {
      name: "GitHub",
      category: "tools",
      level: 85,
      src: "https://img.icons8.com/ios11/512/FFFFFF/github.png",
      description: "Gestion de repositories et workflow CI/CD"
    },
    {
      name: "LabVIEW",
      category: "tools",
      level: 70,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/labview/labview-original.svg",
      description: "Instrumentation et acquisition de données"
    },
    {
      name: "VS Code",
      category: "tools",
      level: 90,
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      description: "Environnement de développement principal"
    }
  ];

  const filteredTechs = activeCategory === 'all'
    ? techItems
    : techItems.filter(tech => tech.category === activeCategory);

  return (
    <section id="skills" className="section">
      <div className="section-header">
        <span className="section-badge">Ce que je maîtrise</span>
        <h2 className="section-title">Compétences techniques</h2>
        <p className="section-subtitle">
          Technologies et outils que j'utilise au quotidien pour créer des solutions performantes
        </p>
      </div>

      {/* Category filters */}
      <div className="skills-filters">
        {skillCategories.map((category) => (
          <button
            key={category.id}
            className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.id)}
          >
            <i className={`fas ${category.icon}`}></i>
            <span>{category.label}</span>
          </button>
        ))}
      </div>

      {/* Tech grid */}
      <div className="tech-grid">
        {filteredTechs.map((tech) => (
          <div
            key={tech.name}
            className="tech-card"
            onMouseEnter={() => setTechHover(tech.name)}
            onMouseLeave={() => setTechHover("")}
          >
            <div className="tech-card-inner">
              <div className="tech-icon-wrapper">
                <img src={tech.src} alt={tech.name} className="tech-icon" />
              </div>
              <h3 className="tech-name">{tech.name}</h3>

              {/* Progress bar */}
              <div className="tech-progress">
                <div
                  className="tech-progress-bar"
                  style={{ width: `${tech.level}%` }}
                ></div>
              </div>

              <p className="tech-description">{tech.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Hover display */}
      {techHover && (
        <div className="tech-hover-display">
          <i className="fas fa-code"></i>
          <span>Actuellement : <strong>{techHover}</strong></span>
        </div>
      )}

      {/* Additional skills */}
      <div className="additional-skills">
        <h3>Autres compétences</h3>
        <div className="skills-tags">
          <span className="skill-tag">
            <i className="fas fa-project-diagram"></i> Méthode Agile / Scrum
          </span>
          <span className="skill-tag">
            <i className="fas fa-mobile-alt"></i> Responsive Design
          </span>
          <span className="skill-tag">
            <i className="fas fa-terminal"></i> Linux & Unix Shell
          </span>
          <span className="skill-tag">
            <i className="fas fa-code-branch"></i> Git & Versioning
          </span>
          <span className="skill-tag">
            <i className="fas fa-laptop-code"></i> Algorithmique & Structures de données
          </span>
          <span className="skill-tag">
            <i className="fas fa-database"></i> Bases de données (SQL)
          </span>
          <span className="skill-tag">
            <i className="fas fa-layer-group"></i> Architecture & POO
          </span>
          <span className="skill-tag">
            <i className="fas fa-rocket"></i> CI/CD & DevOps
          </span>
        </div>
      </div>
    </section>
  );
}