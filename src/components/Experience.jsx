import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap } from '@fortawesome/free-solid-svg-icons';

export default function Experience() {
  const [activeTab, setActiveTab] = useState('work');

 const workExperiences = [
  {
    period: "2025",
    title: "Développeur Logiciel C# / .NET",
    company: "Projet personnel – Application de Gestion Commerciale",
    type: "Personnel",
    description:
      "Conception et développement d’une application desktop dédiée à la gestion de stocks, de clients et de factures, avec une architecture logicielle robuste et maintenable.",
    achievements: [
      "Développement d’une application C# .NET avec interface graphique WPF",
      "Mise en place de l’architecture MVVM pour une séparation claire des responsabilités",
      "Conception et modélisation d’une base de données relationnelle MySQL (clients, produits, commandes)",
      "Implémentation d’un CRUD complet avec validation des données",
      "Génération de rapports et système de recherche avancé",
      "Réalisation de tests unitaires pour fiabiliser l’application"
    ],
    technologies: [
      "C#",
      ".NET",
      "WPF",
      "MVVM",
      "MySQL",
      "SQL",
      "Visual Studio",
      "Git",
      "GitHub"
    ]
  },
  {
    period: "2025",
    title: "Développeur Web Full-Stack",
    company: "Projet académique – Plateforme d’offres d’emploi",
    type: "Académique",
    description:
      "Développement d’une plateforme web full-stack permettant la gestion et la consultation d’offres d’emploi via une architecture modulaire et une API REST.",
    achievements: [
      "Conception d’un tableau de bord interactif côté front-end",
      "Développement d’une API REST avec Node.js et Express",
      "Gestion des utilisateurs et des offres via un système CRUD complet",
      "Connexion à une base de données MySQL pour la persistance des données",
      "Implémentation d’une architecture modulaire et responsive",
      "Utilisation des bonnes pratiques de développement et du versionning Git"
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Node.js",
      "Express",
      "MySQL",
      "API REST",
      "Git",
      "GitHub",
      "VS Code"
    ]
  },
  {
    period: "2024",
    title: "Développeur Data & Automatisation",
    company: "Projet collaboratif – Cartographie des radars",
    type: "Collaboratif",
    description:
      "Mise en place d’une application web de cartographie reposant sur un pipeline automatisé de collecte et de traitement de données publiques.",
    achievements: [
      "Développement d’un pipeline ETL automatisé avec Apache Airflow",
      "Collecte, nettoyage et traitement de données issues d’API publiques",
      "Développement d’un back-end orienté API pour la diffusion des données",
      "Affichage cartographique dynamique des radars par ville ou géolocalisation GPS",
      "Travail en binôme avec méthodologie agile et logique d’apprentissage continu"
    ],
    technologies: [
      "Python",
      "Apache Airflow",
      "ETL",
      "API REST",
      "JavaScript",
      "MySQL",
      "Git",
      "GitHub",
      "Agile"
    ]
  },
  {
    period: "2023",
    title: "Développeur Java – Jeu Vidéo 2D",
    company: "Projet académique – Programmation Orientée Objet",
    type: "Académique",
    description:
      "Développement d’un jeu vidéo 2D en Java mettant en œuvre les principes fondamentaux de la programmation orientée objet et de l’architecture logicielle.",
    achievements: [
      "Conception d’un moteur de jeu basé sur des entités et des collisions",
      "Implémentation de la boucle de jeu et de la logique joueur/environnement",
      "Gestion des scènes, animations et rendus graphiques avec LibGDX",
      "Architecture modulaire facilitant l’évolution du projet"
    ],
    technologies: [
      "Java",
      "Programmation Orientée Objet",
      "LibGDX",
      "Git",
      "GitHub",
      "IDE Java"
    ]
  }
];


  const education = [
    {
      period: "2025 - 2028",
      title: "MSc Informatique",
      institution: "École d'Ingénierie",
      level: "Bac+4/5",
      description: "Formation avancée en développement logiciel et architecture système",
      highlights: [
        "Développement web avancé (React, Node.js, Angular)",
        "Architecture et design patterns",
        "Gestion de bases de données (SQL, NoSQL)",
        "Cloud computing et DevOps",
        "Gestion de projet Agile"
      ]
    },
{
      period: "2024 - 2025",
      title: "Licence Physique ingénierie",
      institution: "Université Claude Bernard Lyon 1",
      level: "Bac+3",
      description: "Spécialisation en physique appliquée, électronique et instrumentation",
      highlights: [
        "Électronique analogique et numérique",
        "Traitement du signal et des images",
        "Mécanique des fluides et des solides",
        "Instrumentation et capteurs",
        "Simulation numérique (Python)"
      ]
    },
    {
      period: "2023 - 2024",
      title: "Licence Physique",
      institution: "Université d'Avignon",
      level: "Bac+2",
      description: "Acquisition du socle fondamental en physique générale et modélisation",
      highlights: [
        "Électromagnétisme et Optique ondulatoire",
        "Thermodynamique classique",
        "Mécanique du point et analytique",
        "Mathématiques pour les sciences",
        "Travaux pratiques et analyse de données"
      ]
    },
    {
      period: "2022 - 2023",
      title: "Licence Physique-Mathématiques",
      institution: "Université d'Avignon",
      level: "Bac+1",
      description: "Formation bi-disciplinaire axée sur la physique théorique et les mathématiques avancées",
      highlights: [
        "Mécanique quantique et physique statistique",
        "Algèbre linéaire et géométrie",
        "Analyse complexe et équations différentielles",
        "Relativité restreinte",
        "Calcul scientifique et modélisation (Matlab/Python)"
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="section-header">
        <span className="section-badge">Mon parcours</span>
        <h2 className="section-title">Expérience & Formation</h2>
        <p className="section-subtitle">
          Découvrez mon parcours professionnel et académique
        </p>
      </div>

      {/* Tabs */}
      <div className="experience-tabs">
        <button 
          className={`tab-btn ${activeTab === 'work' ? 'active' : ''}`}
          onClick={() => setActiveTab('work')}
        >
          <FontAwesomeIcon icon={faBriefcase} />
          <span>Expérience technique</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
          onClick={() => setActiveTab('education')}
        >
          <FontAwesomeIcon icon={faGraduationCap} />
          <span>Formation académique</span>
        </button>
      </div>

      {/* Experience Content */}
      {activeTab === 'work' && (
        <div className="timeline">
          {workExperiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <span className="timeline-period">{exp.period}</span>
                    <span className={`timeline-type ${exp.type.toLowerCase()}`}>
                      {exp.type}
                    </span>
                  </div>
                  <h3 className="timeline-title">{exp.title}</h3>
                  <p className="timeline-company">{exp.company}</p>
                </div>
                
                <p className="timeline-description">{exp.description}</p>
                
                <div className="timeline-achievements">
                  <strong>Réalisations clés :</strong>
                  <ul>
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="timeline-technologies">
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Education Content */}
      {activeTab === 'education' && (
        <div className="timeline">
          {education.map((edu, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker education"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <span className="timeline-period">{edu.period}</span>
                    <span className="timeline-level">{edu.level}</span>
                  </div>
                  <h3 className="timeline-title">{edu.title}</h3>
                  <p className="timeline-company">{edu.institution}</p>
                </div>
                
                <p className="timeline-description">{edu.description}</p>
                
                <div className="timeline-achievements">
                  <strong>Compétences acquises :</strong>
                  <ul>
                    {edu.highlights.map((highlight, i) => (
                      <li key={i}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}