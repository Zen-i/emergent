// Mock data for DIV Studios website
// This simulates backend functionality for development and testing

export const mockServices = [
  {
    id: 1,
    title: "Web Development",
    icon: "Code",
    description: "Custom websites and web applications built with modern technologies. From responsive design to full-stack solutions.",
    features: ["Responsive Design", "Custom Development", "E-commerce Solutions", "API Integration"],
    detailedDescription: "Our web development team specializes in creating modern, responsive websites and web applications using the latest technologies. We handle everything from simple landing pages to complex e-commerce platforms and enterprise applications."
  },
  {
    id: 2,
    title: "Web Hosting",
    icon: "Server", 
    description: "Reliable, fast, and secure hosting solutions for your business. Managed services with 99.9% uptime guarantee.",
    features: ["99.9% Uptime", "SSL Certificates", "Daily Backups", "24/7 Support"],
    detailedDescription: "Our hosting infrastructure is built for reliability and performance. We provide managed hosting solutions with automatic backups, security monitoring, and round-the-clock technical support to keep your website running smoothly."
  },
  {
    id: 3,
    title: "Home Smart Hub",
    icon: "Home",
    description: "Transform your home into a smart ecosystem. Automated solutions for security, lighting, climate, and entertainment.",
    features: ["Home Automation", "Security Systems", "Voice Control", "Remote Monitoring"],
    detailedDescription: "Create a fully integrated smart home experience with our custom automation solutions. Control lighting, climate, security, and entertainment systems from anywhere with voice commands or mobile apps."
  }
];

export const mockCompanyInfo = {
  name: "DIV Studios",
  tagline: "We handle your digital footprint so you can handle your business.",
  description: "Professional IT consulting services specializing in web development, reliable hosting solutions, and cutting-edge smart home automation.",
  contact: {
    email: "hello@divstudios.com",
    phone: "+1 (555) 123-4567",
    location: "Available Nationwide"
  },
  social: {
    linkedin: "#",
    twitter: "#",
    github: "#"
  }
};

// Mock contact form submissions storage
export const mockContactSubmissions = [];

// Simulate form submission
export const submitContactForm = async (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Add to mock storage
      const submission = {
        id: Date.now(),
        ...formData,
        timestamp: new Date().toISOString(),
        status: 'new'
      };
      
      mockContactSubmissions.push(submission);
      
      console.log('Mock form submission:', submission);
      resolve({
        success: true,
        message: "Thank you! We'll get back to you within 24 hours.",
        submissionId: submission.id
      });
    }, 1000); // Simulate network delay
  });
};

// Mock analytics data
export const mockAnalytics = {
  totalVisitors: 1250,
  totalContacts: 87,
  conversionRate: "6.96%",
  popularServices: [
    { service: "Web Development", requests: 45 },
    { service: "Web Hosting", requests: 28 },
    { service: "Home Smart Hub", requests: 14 }
  ]
};