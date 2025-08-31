import React from "react";
import Spline from '@splinetool/react-spline';
import { ArrowRight } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-left">
          <h1 className="display-huge">
            DIV Studios
          </h1>
          <p className="hero-tagline body-large">
            We handle your digital footprint so you can handle your business.
          </p>
          <p className="hero-description body-medium">
            Professional IT consulting services specializing in web development, 
            reliable hosting solutions, and cutting-edge smart home automation.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={scrollToContact}>
              Get Started
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>
              Our Services
            </button>
          </div>
        </div>
        
        <div className="hero-right">
          <div className="spline-container">
            <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;