import React, { useState } from "react";
import joblifeImg from "../assets/JobLife.png";
import dungImg from "../assets/dung.png";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: 1,
      img: joblifeImg,
      alt: "Capture d'écran JobLife Platform",
      title: "JobLife Platform",
      subtitle: "Plateforme de gestion d'offres d'emploi",
      status: "Terminé",
      date: "oct 2025",
      description: "Application web complète permettant aux entreprises de publier des offres d'emploi et aux candidats de postuler en ligne. Inclut un panel d'administration robuste pour la gestion centralisée.",
      context: "Projet personnel visant à créer une solution de recrutement moderne et intuitive, avec une attention particulière portée à l'expérience utilisateur et à la facilité d'administration.",
      features: [
        "Interface utilisateur moderne et responsive avec design épuré",
        "Système d'authentification sécurisé (candidats et recruteurs)",
        "Panel d'administration complet pour gérer offres, candidatures et utilisateurs",
        "Formulaires de candidature dynamiques avec upload de CV",
        "Système de filtrage avancé des offres (localisation, secteur, type de contrat)",
        "Dashboard statistiques pour les recruteurs"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "JWT Auth", "Node.js", "Angular", "Github", "API Rest", "Git", "MySQL"],
      challenges: [
        "Conception d'une architecture de base de données relationnelle optimisée",
        "Mise en place de la sécurité (protection XSS, injection SQL, CSRF)",
        "Gestion des uploads de fichiers et validation côté serveur"
      ],
      results: [
        "Interface fluide et intuitive appréciée lors des tests utilisateurs",
        "Code structuré selon le pattern MVC pour une maintenance facilitée",
        "Base solide pour évolutions futures (système de notifications, chat)"
      ],
      links: {
        github: "https://github.com/samirhouss",
        demo: null
      }
    },
    {
      id: 2,
      img: "https://static.data.gouv.fr/images/75/9946080bd94962a51bd6feae96f8d9.png",
      alt: "Carte interactive des radars",
      title: "Data Extract Project",
      subtitle: "Cartographie dynamique des radars en France",
      status: "En cours",
      date: "2025 - Présent",
      description: "Application web de visualisation interactive des données publiques concernant les radars automatiques en France. Utilise les données ouvertes du gouvernement pour proposer une carte dynamique et informative.",
      context: "Projet personnel explorant les possibilités offertes par l'open data gouvernemental, avec un focus sur la manipulation de grands volumes de données et leur représentation cartographique.",
      features: [
        "Extraction automatisée des données depuis l'API data.gouv.fr",
        "Carte interactive avec géolocalisation précise de chaque radar",
        "Filtres avancés (type de radar, vitesse limite, département)",
        "Statistiques en temps réel sur les radars affichés",
        "Interface responsive adaptée aux mobiles pour consultation en déplacement",
        "Export des données filtrées en format CSV/JSON"
      ],
      technologies: ["Python", "Streamlit", "API", "MySQL", "API Rest", "HTML5", "CSS3", "Snowflake"],
      challenges: [
        "Optimisation des performances avec des milliers de points sur la carte",
        "Gestion du clustering pour améliorer la lisibilité",
        "Traitement et normalisation des données hétérogènes"
      ],
      results: [
        "Affichage fluide de plus de 4000 radars simultanément",
        "Interface intuitive permettant une exploration rapide des données",
        "Code modulaire facilitant l'ajout de nouvelles sources de données"
      ],
      links: {
        github: "https://github.com/samirhouss",
        demo: null
      }
    },
    {
      id: 3,
      img: dungImg,
      alt: "Gameplay du jeu vidéo",
      title: "Rogue-like Game",
      subtitle: "Jeu d'action inspiré de Vampire Survivors",
      status: "Terminé",
      date: "2025 - Présent",
      description: "Développement d'un jeu vidéo d'action avec mécaniques de rogue-like, inspiré par les systèmes de progression et les combats de Vampire Survivors. Focus sur la rejouabilité et l'amélioration continue du personnage.",
      context: "Projet personnel explorant le game development avec JavaScript vanilla, permettant d'approfondir les concepts de programmation orientée objet, gestion d'états et optimisation des performances.",
      features: [
        "Système de combat automatique avec vagues d'ennemis progressives",
        "Mécaniques de progression  amélioration des compétences (level-up)",
        "Génération procédurale des ennemis et des items",
        "Système de particules pour les effets visuels",
        "Gestion de collisions optimisée avec quadtree",
        "Menu de pause, écran de game over et système de score"
      ],
      technologies: ["Java", "OOP",  "Github", "Git", "LibGDX Framework", "Game Loop", "Physics Engine"],
      challenges: [
        "Optimisation du rendu pour maintenir 60 FPS avec des centaines d'entités",
        "Équilibrage du gameplay et courbe de difficulté progressive",
        "Gestion de la mémoire et prévention des fuites mémoire",
        "Implémentation de patterns de design (Factory, Observer, State)"
      ],
      results: [
        "Gameplay fluide et addictif avec boucle de jeu engageante",
        "Architecture code clean et extensible pour ajout de contenu",
        "Apprentissage approfondi de l'optimisation JavaScript"
      ],
      links: {
        github: "https://github.com/samirhouss",
        demo: null
      }
    }
  ];

  const openModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-badge">Réalisations</span>
        <h2 className="section-title">Mes projets</h2>
        <p className="section-subtitle">
          Une sélection de projets démontrant mes compétences en développement full-stack
        </p>
      </div>

      <div className="projects-grid">
        {projectsData.map((project) => (
          <article key={project.id} className="project-card" onClick={() => openModal(project)}>
            <div className="project-image-wrapper">
              <img src={project.img} alt={project.alt} className="project-img" />
              <div className="project-overlay">
                <button className="btn-view-project">
                  <i className="fas fa-eye"></i>
                  <span>Voir le projet</span>
                </button>
              </div>
              <span className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
                {project.status}
              </span>
            </div>
            
            <div className="project-info">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-date">
                  <i className="far fa-calendar"></i> {project.date}
                </span>
              </div>
              
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-excerpt">{project.description}</p>
              
              <div className="project-tech-tags">
                {project.technologies.slice(0, 4).map((tech, i) => (
                  <span key={i} className="tech-tag-small">{tech}</span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="tech-tag-small more">+{project.technologies.length - 4}</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <i className="fas fa-times"></i>
            </button>
            
            <div className="modal-header">
              <div className="modal-image">
                <img src={selectedProject.img} alt={selectedProject.alt} />
              </div>
              <div className="modal-title-section">
                <span className={`project-status ${selectedProject.status.toLowerCase().replace(' ', '-')}`}>
                  {selectedProject.status}
                </span>
                <h2>{selectedProject.title}</h2>
                <p className="modal-subtitle">{selectedProject.subtitle}</p>
                <span className="modal-date">
                  <i className="far fa-calendar"></i> {selectedProject.date}
                </span>
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h3><i className="fas fa-info-circle"></i> Contexte du projet</h3>
                <p>{selectedProject.context}</p>
              </div>

              <div className="modal-section">
                <h3><i className="fas fa-list-check"></i> Fonctionnalités principales</h3>
                <ul className="features-list">
                  {selectedProject.features.map((feature, i) => (
                    <li key={i}>
                      <i className="fas fa-check-circle"></i>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3><i className="fas fa-code"></i> Technologies utilisées</h3>
                <div className="modal-tech-grid">
                  {selectedProject.technologies.map((tech, i) => (
                    <span key={i} className="tech-badge-large">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3><i className="fas fa-mountain"></i> Défis techniques relevés</h3>
                <ul className="challenges-list">
                  {selectedProject.challenges.map((challenge, i) => (
                    <li key={i}>
                      <i className="fas fa-bolt"></i>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3><i className="fas fa-trophy"></i> Résultats et apprentissages</h3>
                <ul className="results-list">
                  {selectedProject.results.map((result, i) => (
                    <li key={i}>
                      <i className="fas fa-star"></i>
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-actions">
                {selectedProject.links.github && (
                  <a 
                    href={selectedProject.links.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-modal github"
                  >
                    <i className="fab fa-github"></i>
                    <span>Voir sur GitHub</span>
                  </a>
                )}
                {selectedProject.links.demo && (
                  <a 
                    href={selectedProject.links.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-modal demo"
                  >
                    <i className="fas fa-external-link-alt"></i>
                    <span>Voir la démo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}