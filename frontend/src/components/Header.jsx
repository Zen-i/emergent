import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="dark-header">
      <div className="dark-logo-container">
        <h1 className="dark-logo-text">DIV Studios</h1>
      </div>
      
      <nav className={`dark-nav ${isMenuOpen ? 'dark-nav-mobile-open' : ''}`}>
        <button 
          className="dark-nav-link"
          onClick={() => scrollToSection('home')}
        >
          Home
        </button>
        <button 
          className="dark-nav-link"
          onClick={() => scrollToSection('services')}
        >
          Services
        </button>
        <button 
          className="dark-nav-link"
          onClick={() => scrollToSection('contact')}
        >
          Contact
        </button>
      </nav>

      <button 
        className="dark-mobile-menu-toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
};

export default Header;