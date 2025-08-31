import React from "react";
import { Code, Server, Home, ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Code size={48} />,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies. From responsive design to full-stack solutions.",
      features: ["Responsive Design", "Custom Development", "E-commerce Solutions", "API Integration"]
    },
    {
      icon: <Server size={48} />,
      title: "Web Hosting",
      description: "Reliable, fast, and secure hosting solutions for your business. Managed services with 99.9% uptime guarantee.",
      features: ["99.9% Uptime", "SSL Certificates", "Daily Backups", "24/7 Support"]
    },
    {
      icon: <Home size={48} />,
      title: "Home Smart Hub",
      description: "Transform your home into a smart ecosystem. Automated solutions for security, lighting, climate, and entertainment.",
      features: ["Home Automation", "Security Systems", "Voice Control", "Remote Monitoring"]
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="dark-content-container">
        <div className="services-header">
          <h2 className="display-large">Our Services</h2>
          <p className="body-medium services-subtitle">
            Comprehensive IT solutions tailored to your business needs
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="heading-2">{service.title}</h3>
              <p className="body-medium service-description">
                {service.description}
              </p>
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="body-small">
                    <ArrowRight size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="btn-secondary service-cta">
                Learn More
                <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;