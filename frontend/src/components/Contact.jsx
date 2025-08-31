import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    details: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    console.log("Form submitted:", formData);
    toast.success("Thank you! We'll get back to you within 24 hours.");
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      details: ""
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="dark-content-container">
        <div className="contact-header">
          <h2 className="display-large">Get In Touch</h2>
          <p className="body-medium contact-subtitle">
            Ready to transform your digital presence? Let's discuss your project.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3 className="heading-2">Contact Information</h3>
            <div className="contact-details">
              <div className="contact-item">
                <Mail size={24} />
                <div>
                  <h4 className="body-large">Email</h4>
                  <p className="body-medium">hello@divstudios.com</p>
                </div>
              </div>
              <div className="contact-item">
                <Phone size={24} />
                <div>
                  <h4 className="body-large">Phone</h4>
                  <p className="body-medium">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="contact-item">
                <MapPin size={24} />
                <div>
                  <h4 className="body-large">Location</h4>
                  <p className="body-medium">Available Nationwide</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name" className="body-medium">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="body-medium">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone" className="body-medium">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="service" className="body-medium">Service Interest</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">Select a service</option>
                  <option value="web-development">Web Development</option>
                  <option value="web-hosting">Web Hosting</option>
                  <option value="smart-hub">Home Smart Hub</option>
                  <option value="consultation">General Consultation</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="details" className="body-medium">Project Details *</label>
              <textarea
                id="details"
                name="details"
                value={formData.details}
                onChange={handleChange}
                required
                rows="5"
                className="form-textarea"
                placeholder="Tell us about your project requirements..."
              ></textarea>
            </div>

            <button type="submit" className="btn-primary form-submit">
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;