import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="dark-content-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="heading-2">DIV Studios</h3>
            <p className="body-medium footer-tagline">
              We handle your digital footprint so you can handle your business.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4 className="heading-3">Services</h4>
              <ul className="footer-list">
                <li><a href="#services" className="body-small">Web Development</a></li>
                <li><a href="#services" className="body-small">Web Hosting</a></li>
                <li><a href="#services" className="body-small">Home Smart Hub</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="heading-3">Contact</h4>
              <div className="footer-contact">
                <div className="footer-contact-item">
                  <Mail size={16} />
                  <span className="body-small">hello@divstudios.com</span>
                </div>
                <div className="footer-contact-item">
                  <Phone size={16} />
                  <span className="body-small">+1 (555) 123-4567</span>
                </div>
                <div className="footer-contact-item">
                  <MapPin size={16} />
                  <span className="body-small">Available Nationwide</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="body-small">
            © {currentYear} DIV Studios. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;