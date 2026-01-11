import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faEnvelope, faPhone, faLocationDot, faUser, faComment } from '@fortawesome/free-solid-svg-icons';
import cvPdf from "../assets/cv.pdf";

export default function Contact() {
  const [formMessage, setFormMessage] = useState("");
  const [formStatus, setFormStatus] = useState(""); // 'success', 'error', 'loading'
  const [mailtoVisible, setMailtoVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  useEffect(() => {
    emailjs.init("4eBOkOZ518SKK7css");
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleMailto = () => {
    const body = `${formData.message}\n\n---\nDe: ${formData.name}\nEmail: ${formData.email}`;
    window.location.href = `mailto:samir.hssn84@gmail.com?subject=${encodeURIComponent(
      formData.subject || "Contact portfolio"
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormMessage("Envoi en cours...");
    setFormStatus("loading");
    setMailtoVisible(false);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    };

    try {
      await emailjs.send("service_8vx4owd", "template_xjkobia", templateParams);
      setFormMessage("Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.");
      setFormStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setFormMessage("");
        setFormStatus("");
      }, 5000);
    } catch (err) {
      setFormMessage("Échec de l'envoi. Veuillez utiliser le bouton 'Ouvrir mail' ou me contacter directement.");
      setFormStatus("error");
      setMailtoVisible(true);
    }
  };

  const contactMethods = [
    {
      icon: faEnvelope,
      title: "Email",
      value: "samir.hssn84@gmail.com",
      link: "mailto:samir.hssn84@gmail.com",
      color: "#EA4335"
    },
    {
      icon: faPhone,
      title: "Téléphone",
      value: "+33 6 03 95 66 21",
      link: "tel:+33603956621",
      color: "#34A853"
    },
    {
      icon: faLocationDot,
      title: "Localisation",
      value: "Lyon, France",
      link: null,
      color: "#FBBC04"
    }
  ];

  return (
    <section id="contact" className="section">
      <div className="section-header">
        <span className="section-badge">Restons en contact</span>
        <h2 className="section-title">Contactez-moi</h2>
        <p className="section-subtitle">
          Une question ? Un projet ? N'hésitez pas à me contacter, je serais ravi d'échanger avec vous
        </p>
      </div>

      <div className="contact-container">
        {/* Contact Info Cards */}
        <div className="contact-info-cards">
          <div className="contact-intro">
            <h3>Discutons de votre projet</h3>
            <p>
              Je suis actuellement à la recherche d'une alternance pour janvier 2026. 
              Si vous recherchez un développeur motivé et polyvalent, je serais ravi de discuter 
              de la manière dont je peux contribuer à vos projets.
            </p>
          </div>

          {contactMethods.map((method, index) => (
            <div key={index} className="contact-method-card">
              <div className="contact-method-icon" style={{ backgroundColor: `${method.color}20`, color: method.color }}>
                <FontAwesomeIcon icon={method.icon} />
              </div>
              <div className="contact-method-info">
                <h4>{method.title}</h4>
                {method.link ? (
                  <a href={method.link} className="contact-method-value">
                    {method.value}
                  </a>
                ) : (
                  <p className="contact-method-value">{method.value}</p>
                )}
              </div>
            </div>
          ))}

          {/* Social Links */}
          <div className="contact-social">
            <h4>Retrouvez-moi aussi sur</h4>
            <div className="social-links-grid">
              <a
                href="https://www.linkedin.com/in/samir-houssaini-9a920a2b4/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-card linkedin"
              >
                <i className="fab fa-linkedin"></i>
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/samirhouss"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-card github"
              >
                <i className="fab fa-github"></i>
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* CV Download */}
          <div className="contact-cv">
            <a href={cvPdf} download className="btn-cv-download">
              <i className="fas fa-file-download"></i>
              <div>
                <strong>Télécharger mon CV</strong>
                <span>Format PDF - 200 Ko</span>
              </div>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper">
          <div className="form-header">
            <FontAwesomeIcon icon={faComment} className="form-icon" />
            <h3>Envoyez-moi un message</h3>
            <p>Remplissez le formulaire ci-dessous et je vous répondrai rapidement</p>
          </div>

          <form id="contact-form" onSubmit={handleSubmit} className="form-contact">
            <div className="form-group">
              <label htmlFor="name">
                <FontAwesomeIcon icon={faUser} />
                <span>Nom complet *</span>
              </label>
              <input 
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Votre nom"
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                <FontAwesomeIcon icon={faEnvelope} />
                <span>Adresse email *</span>
              </label>
              <input 
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="votre.email@exemple.com"
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">
                <i className="fas fa-tag"></i>
                <span>Sujet *</span>
              </label>
              <input 
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Objet de votre message"
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">
                <i className="fas fa-comment-dots"></i>
                <span>Message *</span>
              </label>
              <textarea 
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                placeholder="Décrivez votre projet ou posez-moi vos questions..."
                required
              ></textarea>
            </div>

            <div className="form-buttons">
              <button type="submit" className="btn-primary" disabled={formStatus === 'loading'}>
                <FontAwesomeIcon icon={faPaperPlane} />
                <span>{formStatus === 'loading' ? 'Envoi...' : 'Envoyer le message'}</span>
              </button>

              {mailtoVisible && (
                <button type="button" className="btn-outline" onClick={handleMailto}>
                  <i className="fas fa-envelope-open-text"></i>
                  <span>Ouvrir dans mon client mail</span>
                </button>
              )}
            </div>

            {formMessage && (
              <div className={`form-message ${formStatus}`}>
                <i className={`fas ${formStatus === 'success' ? 'fa-check-circle' : formStatus === 'error' ? 'fa-exclamation-circle' : 'fa-spinner fa-spin'}`}></i>
                <span>{formMessage}</span>
              </div>
            )}
          </form>

          <p className="form-note">
            <i className="fas fa-lock"></i>
            Vos informations sont sécurisées et ne seront jamais partagées
          </p>
        </div>
      </div>
    </section>
  );
}