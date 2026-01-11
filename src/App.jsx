import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      if (mobileOpen) setMobileOpen(false);
    }
  };

  return (
    <div className="App">
      <Header 
        mobileOpen={mobileOpen} 
        setMobileOpen={setMobileOpen} 
        handleScrollTo={handleScrollTo}
        scrolled={scrolled}
      />
      
      <main>
        <Hero handleScrollTo={handleScrollTo} />
        <About handleScrollTo={handleScrollTo} />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer handleScrollTo={handleScrollTo} />
      </main>
    </div>
  );
}