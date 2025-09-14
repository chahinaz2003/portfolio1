import React, { useState, useEffect } from 'react';

// Navbar Component
const Navbar = () => {
  const [activeSection, setActiveSection] = useState('portfolio');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <button 
            onClick={() => scrollToSection('portfolio')}
            className="nav-logo-button"
          >
            <span id='Portfolio' className="logo-text">Bounoua Chahinez</span>
            <div className="logo-glow"></div>
          </button>
        </div>
        <div className="nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
              <div className="nav-link-glow"></div>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

// InfoPersonnel Component (Hero Section)
const InfoPersonnel = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="portfolio" className={`hero-section ${isVisible ? 'visible' : ''}`}>
      <div className="hero-container">
        <div className="hero-content">
          <div className="profile-image-container">
            <div className="profile-image">
              <div className="image-placeholder">
                <span className="initial">C</span>
              </div>
              <div className="image-ring"></div>
              <div className="image-particles">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className="particle" style={{
                    '--delay': `${i * 0.2}s`,
                    '--angle': `${i * 18}deg`
                  }}></div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="hero-text">
            <div className="hero-greeting">
              <span className="wave">👋</span> Hello, World!
            </div>
            <h1 className="hero-title">
              I'm <span className="highlight">Bounoua Chahinez</span>
            </h1>
            <p className="hero-subtitle">
              <span className="typing-text">Full-Stack Developer</span>
              <span className="cursor"></span>
            </p>
            <p className="hero-description">
              Passionate full-stack developer crafting 
              beautiful, responsive web applications using React, Node.js, and modern technologies.
              I love turning complex problems into simple, elegant solutions.
            </p>
            
            <div className="hero-buttons">
              <button 
                className="btn btn-primary" 
                onClick={() => {
                  console.log('Contact Me clicked');
                  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Contact Me</span>
                <div className="btn-glow"></div>
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => {
                  console.log('View Projects clicked');
                  document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>View Projects</span>
                <div className="btn-glow"></div>
              </button>
            </div>
          </div>
        </div>
        
        <div className="hero-background">
          <div className="grid-bg"></div>
          <div className="floating-orbs">
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>
            <div className="orb orb-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const skills = [
    'Java (Spring Boot)', 'API REST', 'Node.js', 'Python', 'Microservices Architecture', 'Kafka Axon', 'C++',
    'JavaScript', 'HTML/CSS', 'Bootstrap', 'React',
    'Flutter', 'Dart',
    'SQL', 'NoSQL (MongoDB)', 'Oracle',
    'Docker',
    'Git', 'GitHub'
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">
          <span className="title-text">About Me</span>
          <div className="title-line"></div>
        </h2>
        <div className="about-content">
          <div className="about-text">
            <div className="about-card">
              <div className="card-glow"></div>
              <p>
                I'm a passionate full-stack developer who loves creating digital experiences that make a difference. 
                With a strong foundation in both front-end and back-end technologies, I enjoy the challenge of 
                building complete solutions from concept to deployment.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
                or sharing knowledge with the developer community through blog posts and mentoring.
              </p>
            </div>
          </div>
          <div className="skills-categories">
            <div className="skill-category">
              <h3 className="skill-category-title">Technical Skills</h3>
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <div key={skill} className="skill-item" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="skill-content">
                      <span>{skill}</span>
                    </div>
                    <div className="skill-glow"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Experience Section
const ExperienceSection = () => {
  const experiences = [
    {
      title: "Intern at the Communication and Transmission Center (CTMAGHNIA)",
      company: "Algérie Télécom",
      period: "Dec 2023",
      description: "Maintained energy systems, testing backup generators and monitoring voltages/currents. Managed transmission equipment, conducting fault logging and 2Mbit/s link analysis. Learned PDH, SDH, and D-WDM systems, working with Siemens, Huawei, and Ericsson equipment. Ensured safety compliance and collaborated effectively within the CTMAGHNIA team."
    },
    {
      title: "Intern",
      company: "Data Master (Private Enterprise)",
      period: "Sept 2024",
      description: "Developed To-Do List web application using React and Node.js. Implemented task management features with user authentication and role-based access. Learned Docker fundamentals and its utility for containerizing applications, ensuring consistent development and deployment environments. Collaborated with the Data Master team to enhance software development skills."
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">
          <span className="title-text">Experience</span>
          <div className="title-line"></div>
        </h2>
        <div className="timeline">
          <div className="timeline-line"></div>
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <div className="marker-inner"></div>
                <div className="marker-pulse"></div>
              </div>
              <div className="timeline-content">
                <div className="timeline-card">
                  <div className="card-header">
                    <h3 className="timeline-title">{exp.title}</h3>
                    <span className="timeline-period">{exp.period}</span>
                  </div>
                  <h4 className="timeline-company">{exp.company}</h4>
                  <p className="timeline-description">{exp.description}</p>
                  <div className="timeline-glow"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Projects Section
const ProjectsSection = () => {
  const projects = [
    {
      title: "GeoSafe | Geolocation-Based Alert Management 2024-2025",
      description: "Microservices-based platform for telecom operators to manage geo-targeted alerts. Objective: Enhance public safety with real-time, location-based notifications and feedback analysis. Features: Real-time geolocation tracking, multi-zone alerts, multi-channel notifications (SMS, voice, email, push), sentiment-based feedback, JWT authentication. Role: Developed scalable microservices, integrated AI for sentiment analysis, and built cross-platform web (React + Tailwind CSS) and mobile (Flutter) interfaces.",
      technologies: ["Node.js", "Spring Boot", "MongoDB", "MySQL", "Kafka", "WebSockets", "Hugging Face API"],
      image: "🌍"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">
          <span className="title-text">Featured Projects</span>
          <div className="title-line"></div>
        </h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <span className="project-emoji">{project.image}</span>
                <div className="project-overlay">
                  <div className="overlay-pattern"></div>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      <span>{tech}</span>
                      <div className="tech-glow"></div>
                    </span>
                  ))}
                </div>
                <div className="project-buttons">
                  <button className="btn btn-small btn-primary">
                    <span>View Demo</span>
                    <div className="btn-glow"></div>
                  </button>
                  <button className="btn btn-small btn-secondary">
                    <span>Source Code</span>
                    <div className="btn-glow"></div>
                  </button>
                </div>
              </div>
              <div className="project-card-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">
          <span className="title-text">Get In Touch</span>
          <div className="title-line"></div>
        </h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-card">
              <h3>Let's work together!</h3>
              <p>
                I'm always interested in new opportunities and exciting projects. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="contact-icon">
                    <span>📧</span>
                  </div>
                  <span>c.bounoua@esi-sba.dz</span>
                </div>
                <div className="contact-method">
                  <div className="contact-icon">
                    <span>📱</span>
                  </div>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-method">
                  <div className="contact-icon">
                    <span>🌐</span>
                  </div>
                  <span>LinkedIn | GitHub</span>
                </div>
              </div>
              <div className="contact-card-glow"></div>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-glow"></div>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <div className="input-glow"></div>
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <div className="input-glow"></div>
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <div className="input-glow"></div>
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              <span>Send Message</span>
              <div className="btn-glow"></div>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <InfoPersonnel />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          --accent-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          --dark-gradient: linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 50%, #2d1b3d 100%);
          --glass-bg: rgba(255, 255, 255, 0.05);
          --glass-border: rgba(255, 255, 255, 0.1);
        }

        .app {
          background: var(--dark-gradient);
          min-height: 100vh;
          color: white;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          overflow-x: hidden;
        }

        .container {
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* Enhanced Navbar */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(12, 12, 12, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--glass-border);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .navbar.scrolled {
          background: rgba(12, 12, 12, 0.95);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1.2rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-logo {
          position: relative;
        }

        .nav-logo-button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
        }

        .logo-text {
          font-size: 1.6rem;
          font-weight: 700;
          background: var(--accent-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
          z-index: 2;
        }

        .logo-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--accent-gradient);
          filter: blur(10px);
          opacity: 0.3;
          z-index: 1;
        }

        .nav-links {
          display: flex;
          gap: 2.5rem;
        }

        .nav-link {
          background: none;
          border: none;
          color: #e2e8f0;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          position: relative;
          padding: 0.8rem 0;
          transition: all 0.3s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #4facfe;
        }

        .nav-link-glow {
          position: absolute;
          bottom: -2px;
          left: 50%;
          width: 0;
          height: 2px;
          background: var(--accent-gradient);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateX(-50%);
          border-radius: 2px;
        }

        .nav-link:hover .nav-link-glow,
        .nav-link.active .nav-link-glow {
          width: 100%;
          box-shadow: 0 0 20px rgba(79, 172, 254, 0.5);
        }

        /* Modern Hero Section */
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(50px);
          transition: all 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hero-section.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
          position: relative;
          z-index: 2;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1.8fr;
          gap: 5rem;
          align-items: center;
        }

        /* Enhanced Profile Image */
        .profile-image-container {
          display: flex;
          justify-content: center;
          position: relative;
        }

        .profile-image {
          position: relative;
        }

        .image-placeholder {
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: var(--accent-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 5rem;
          font-weight: 700;
          color: white;
          box-shadow: 0 20px 60px rgba(79, 172, 254, 0.3);
          position: relative;
          z-index: 3;
        }

        .image-ring {
          position: absolute;
          top: -20px;
          left: -20px;
          right: -20px;
          bottom: -20px;
          border: 3px solid transparent;
          border-radius: 50%;
          background: linear-gradient(45deg, #4facfe, #00f2fe, #667eea, #764ba2);
          background-size: 400% 400%;
          animation: gradientRotate 8s ease infinite;
          z-index: 2;
        }

        .image-particles {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 1;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: var(--accent-gradient);
          border-radius: 50%;
          animation: particleFloat 6s ease-in-out infinite;
          animation-delay: var(--delay);
          transform: rotate(var(--angle)) translateX(200px);
        }

        @keyframes gradientRotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes particleFloat {
          0%, 100% { opacity: 0; transform: rotate(var(--angle)) translateX(200px) scale(0); }
          50% { opacity: 1; transform: rotate(var(--angle)) translateX(250px) scale(1); }
        }

        .hero-text {
          text-align: left;
        }

        .hero-greeting {
          font-size: 1.2rem;
          color: #94a3b8;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .wave {
          animation: wave 2s ease-in-out infinite;
          transform-origin: 70% 70%;
        }

        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }

        .highlight {
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
        }

        .hero-subtitle {
          font-size: 1.8rem;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .typing-text {
          background: var(--secondary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 600;
        }

        .cursor {
          display: inline-block;
          width: 3px;
          height: 1.8rem;
          background: #f5576c;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .hero-description {
          font-size: 1.15rem;
          color: #cbd5e1;
          margin-bottom: 3rem;
          max-width: 600px;
          line-height: 1.7;
        }

        /* Enhanced Buttons */
        .hero-buttons {
          display: flex;
          gap: 1.5rem;
          position: relative;
          z-index: 10; /* Ensure buttons are above background elements */
        }

        .btn {
          position: relative;
          padding: 1rem 2rem;
          border: none;
          border-radius: 50px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          backdrop-filter: blur(10px);
          pointer-events: auto; /* Ensure buttons are clickable */
          z-index: 10; /* Ensure buttons are above other elements */
        }

        .btn span {
          position: relative;
          z-index: 2;
        }

        .btn-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: inherit;
          filter: blur(15px);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 1;
        }

        .btn:hover .btn-glow {
          opacity: 0.6;
        }

        .btn-primary {
          background: var(--accent-gradient);
          color: white;
          box-shadow: 0 8px 25px rgba(79, 172, 254, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(79, 172, 254, 0.4);
        }

        .btn-secondary {
          background: var(--glass-bg);
          color: #4facfe;
          border: 1px solid var(--glass-border);
        }

        .btn-secondary:hover {
          background: rgba(79, 172, 254, 0.1);
          transform: translateY(-3px);
          border-color: #4facfe;
        }

        .btn-small {
          padding: 0.7rem 1.5rem;
          font-size: 0.9rem;
        }

        .btn-full {
          width: 100%;
        }

        /* Modern Background */
        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1; /* Lower z-index to ensure buttons are above */
          overflow: hidden;
        }

        .grid-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            linear-gradient(rgba(79, 172, 254, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(79, 172, 254, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: gridMove 20s linear infinite;
          z-index: 1; /* Ensure below buttons */
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        .floating-orbs {
          position: absolute;
          width: 100%;
          height: 100%;
          z-index: 1; /* Ensure below buttons */
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          opacity: 0.3;
          filter: blur(1px);
          animation: orbFloat 20s ease-in-out infinite;
        }

        .orb-1 {
          width: 200px;
          height: 200px;
          background: var(--accent-gradient);
          top: 10%;
          left: 10%;
          animation-delay: 0s;
        }

        .orb-2 {
          width: 150px;
          height: 150px;
          background: var(--secondary-gradient);
          top: 60%;
          right: 15%;
          animation-delay: 7s;
        }

        .orb-3 {
          width: 100px;
          height: 100px;
          background: var(--primary-gradient);
          bottom: 30%;
          left: 70%;
          animation-delay: 14s;
        }

        @keyframes orbFloat {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
        }

        /* Enhanced Section Styles */
        section {
          padding: 6rem 0;
          position: relative;
        }

        .section-title {
          text-align: center;
          margin-bottom: 4rem;
          position: relative;
        }

        .title-text {
          font-size: 3rem;
          font-weight: 700;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-block;
          position: relative;
        }

        .title-line {
          width: 100px;
          height: 4px;
          background: var(--accent-gradient);
          margin: 1rem auto;
          border-radius: 2px;
          position: relative;
        }

        .title-line::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--accent-gradient);
          filter: blur(10px);
          opacity: 0.5;
        }

        /* Enhanced About Section */
        .about-section {
          background: radial-gradient(ellipse at center, rgba(102, 126, 234, 0.05) 0%, transparent 70%);
          position: relative;
        }

        .about-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="%23ffffff" opacity="0.02"/><circle cx="75" cy="75" r="1" fill="%23ffffff" opacity="0.02"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
          opacity: 0.5;
        }

        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
          position: relative;
          z-index: 2;
        }

        .about-card {
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          padding: 3rem;
          position: relative;
          overflow: hidden;
        }

        .about-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: var(--accent-gradient);
        }

        .card-glow {
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: var(--accent-gradient);
          filter: blur(20px);
          opacity: 0.1;
          border-radius: 22px;
          z-index: -1;
        }

        .about-text p {
          font-size: 1.1rem;
          color: #cbd5e1;
          margin-bottom: 1.5rem;
          line-height: 1.8;
        }

        .skill-category-title {
          font-size: 1.5rem;
          color: #e2e8f0;
          margin-bottom: 2rem;
          font-weight: 600;
          text-align: center;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
        }

        .skill-item {
          position: relative;
          animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          opacity: 0;
          transform: translateY(30px);
        }

        .skill-content {
          background: var(--glass-bg);
          backdrop-filter: blur(15px);
          border: 1px solid var(--glass-border);
          padding: 1.2rem;
          border-radius: 15px;
          text-align: center;
          font-weight: 500;
          color: #e2e8f0;
          position: relative;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .skill-content::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(79, 172, 254, 0.1), transparent);
          transition: left 0.5s;
        }

        .skill-item:hover .skill-content::before {
          left: 100%;
        }

        .skill-item:hover .skill-content {
          transform: translateY(-5px);
          border-color: rgba(79, 172, 254, 0.3);
          box-shadow: 0 10px 30px rgba(79, 172, 254, 0.2);
        }

        .skill-glow {
          position: absolute;
          top: -1px;
          left: -1px;
          right: -1px;
          bottom: -1px;
          background: var(--accent-gradient);
          filter: blur(15px);
          opacity: 0;
          border-radius: 16px;
          z-index: -1;
          transition: opacity 0.3s ease;
        }

        .skill-item:hover .skill-glow {
          opacity: 0.3;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Enhanced Experience Section */
        .experience-section {
          background: linear-gradient(135deg, rgba(118, 75, 162, 0.03) 0%, rgba(102, 126, 234, 0.03) 100%);
          position: relative;
        }

        .timeline {
          position: relative;
          padding-left: 3rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .timeline-line {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--accent-gradient);
          border-radius: 2px;
          box-shadow: 0 0 20px rgba(79, 172, 254, 0.3);
        }

        .timeline-item {
          position: relative;
          margin-bottom: 4rem;
          padding-left: 3rem;
        }

        .timeline-marker {
          position: absolute;
          left: -3rem;
          top: 1rem;
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 50%;
          background: var(--dark-gradient);
          border: 3px solid #4facfe;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .marker-inner {
          width: 0.5rem;
          height: 0.5rem;
          border-radius: 50%;
          background: var(--accent-gradient);
        }

        .marker-pulse {
          position: absolute;
          top: -8px;
          left: -8px;
          right: -8px;
          bottom: -8px;
          border: 2px solid rgba(79, 172, 254, 0.3);
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }

        .timeline-card {
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          padding: 2.5rem;
          position: relative;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .timeline-card:hover {
          transform: translateY(-5px);
          border-color: rgba(79, 172, 254, 0.3);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .timeline-title {
          font-size: 1.4rem;
          font-weight: 600;
          color: #e2e8f0;
          margin: 0;
          flex: 1;
        }

        .timeline-period {
          font-size: 0.9rem;
          color: #4facfe;
          font-weight: 600;
          background: rgba(79, 172, 254, 0.1);
          padding: 0.3rem 0.8rem;
          border-radius: 15px;
          border: 1px solid rgba(79, 172, 254, 0.2);
        }

        .timeline-company {
          font-size: 1.1rem;
          color: #f093fb;
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .timeline-description {
          color: #cbd5e1;
          line-height: 1.7;
          margin: 0;
        }

        .timeline-glow {
          position: absolute;
          top: -1px;
          left: -1px;
          right: -1px;
          bottom: -1px;
          background: var(--accent-gradient);
          filter: blur(20px);
          opacity: 0;
          border-radius: 21px;
          z-index: -1;
          transition: opacity 0.3s ease;
        }

        .timeline-card:hover .timeline-glow {
          opacity: 0.1;
        }

        /* Enhanced Projects Section */
        .projects-section {
          background: radial-gradient(ellipse at center, rgba(245, 87, 108, 0.05) 0%, transparent 70%);
          position: relative;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 3rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .project-card {
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          border-radius: 25px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          group: hover;
        }

        .project-card:hover {
          transform: translateY(-10px) scale(1.02);
          border-color: rgba(79, 172, 254, 0.3);
        }

        .project-image {
          height: 200px;
          background: var(--accent-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          position: relative;
          overflow: hidden;
        }

        .project-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.2);
        }

        .overlay-pattern {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
        }

        .project-content {
          padding: 2.5rem;
          position: relative;
        }

        .project-title {
          font-size: 1.4rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          color: #e2e8f0;
          line-height: 1.3;
        }

        .project-description {
          color: #cbd5e1;
          margin-bottom: 2rem;
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .project-technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
          margin-bottom: 2rem;
        }

        .tech-tag {
          position: relative;
          background: rgba(79, 172, 254, 0.1);
          border: 1px solid rgba(79, 172, 254, 0.2);
          color: #4facfe;
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .tech-tag:hover {
          background: rgba(79, 172, 254, 0.2);
          border-color: rgba(79, 172, 254, 0.4);
          transform: translateY(-2px);
        }

        .tech-glow {
          position: absolute;
          top: -1px;
          left: -1px;
          right: -1px;
          bottom: -1px;
          background: var(--accent-gradient);
          filter: blur(10px);
          opacity: 0;
          border-radius: 21px;
          z-index: -1;
          transition: opacity 0.3s ease;
        }

        .tech-tag:hover .tech-glow {
          opacity: 0.3;
        }

        .project-buttons {
          display: flex;
          gap: 1rem;
        }

        .project-card-glow {
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: var(--accent-gradient);
          filter: blur(30px);
          opacity: 0;
          border-radius: 27px;
          z-index: -1;
          transition: opacity 0.4s ease;
        }

        .project-card:hover .project-card-glow {
          opacity: 0.2;
        }

        /* Enhanced Contact Section */
        .contact-section {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.03) 0%, rgba(118, 75, 162, 0.03) 100%);
          position: relative;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
        }

        .contact-card {
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          border-radius: 25px;
          padding: 3rem;
          position: relative;
          overflow: hidden;
          height: fit-content;
        }

        .contact-card h3 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
          background: var(--secondary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 700;
        }

        .contact-card p {
          color: #cbd5e1;
          margin-bottom: 2.5rem;
          line-height: 1.7;
          font-size: 1.1rem;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-method {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          color: #e2e8f0;
          font-size: 1rem;
          transition: all 0.3s ease;
          padding: 0.5rem;
          border-radius: 10px;
        }

        .contact-method:hover {
          color: #4facfe;
          background: rgba(79, 172, 254, 0.05);
        }

        .contact-icon {
          width: 50px;
          height: 50px;
          background: var(--accent-gradient);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        .contact-card-glow {
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: var(--secondary-gradient);
          filter: blur(25px);
          opacity: 0.1;
          border-radius: 27px;
          z-index: -1;
        }

        .contact-form {
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          border-radius: 25px;
          padding: 3rem;
          position: relative;
          overflow: hidden;
        }

        .form-glow {
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: var(--accent-gradient);
          filter: blur(25px);
          opacity: 0.1;
          border-radius: 27px;
          z-index: -1;
        }

        .form-group {
          margin-bottom: 2rem;
          position: relative;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 1.2rem 1.5rem;
          border: 1px solid var(--glass-border);
          border-radius: 15px;
          background: rgba(255, 255, 255, 0.03);
          color: white;
          font-size: 1rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(10px);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #4facfe;
          box-shadow: 0 0 0 3px rgba(79, 172, 254, 0.1);
          background: rgba(255, 255, 255, 0.05);
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: #94a3b8;
        }

        .input-glow {
          position: absolute;
          top: -1px;
          left: -1px;
          right: -1px;
          bottom: -1px;
          background: var(--accent-gradient);
          filter: blur(15px);
          opacity: 0;
          border-radius: 16px;
          z-index: -1;
          transition: opacity 0.3s ease;
        }

        .form-group input:focus + .input-glow,
        .form-group textarea:focus + .input-glow {
          opacity: 0.2;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3rem;
          }

          .about-content,
          .contact-content {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .hero-title {
            font-size: 3rem;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .nav-container {
            padding: 1rem;
            flex-direction: column;
            gap: 1rem;
          }

          .nav-links {
            gap: 1.5rem;
            flex-wrap: wrap;
            justify-content: center;
          }

          .nav-link {
            font-size: 0.9rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .title-text {
            font-size: 2.2rem;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
            gap: 1rem;
          }

          .container {
            padding: 0 1rem;
          }

          .timeline {
            padding-left: 2rem;
          }

          .timeline-item {
            padding-left: 2rem;
          }

          .timeline-marker {
            left: -2rem;
          }

          .card-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .project-card {
            margin: 0 1rem;
          }

          .skills-grid {
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }

          .image-placeholder {
            width: 200px;
            height: 200px;
            font-size: 3.5rem;
          }

          .image-ring {
            top: -15px;
            left: -15px;
            right: -15px;
            bottom: -15px;
          }

          .about-card,
          .contact-card,
          .contact-form,
          .timeline-card {
            padding: 2rem;
          }

          .project-content {
            padding: 2rem;
          }

          section {
            padding: 4rem 0;
          }
        }
      `}</style>
    </div>
  );
};

export default App;