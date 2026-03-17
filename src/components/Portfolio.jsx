import React from 'react';
import './Portfolio.css'; 
const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <header>
        <div className="logo">IT Specialist Portfolio</div>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#project">Projects</a>
          <a href="#reflection">Vision</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="content">
          <h1>Hello, I'm Juegos Darymoyd</h1>
          <div className="typewriter">I'm an aspiring <span>IT Specialist</span></div>
          <p>
            Dedicated to building robust digital solutions through clean code, 
            efficient server management, and continuous technical evolution.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <h2>About Me</h2>
        <p>
          I am a technology enthusiast driven by the challenge of solving complex digital problems. 
          With a strong foundation in systems architecture and web development, I focus on 
          creating seamless user experiences. I am constantly exploring the intersection of 
          software efficiency and modern hardware capabilities.
          <br /><br />
          Beyond the terminal, I am a strategic thinker who enjoys gaming and mobile technology, 
          which fuels my interest in how high-performance applications are built and maintained. 
          I believe that staying curious is the key to mastering the ever-changing IT landscape.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <h2>Technical Skills</h2>
        <ul>
          <li><strong>Frontend:</strong> HTML5, CSS3, Responsive Design</li>
          <li><strong>Backend/DevOps:</strong> XAMPP Environment, Server Configuration</li>
          <li><strong>Languages:</strong> JavaScript, PHP (Local Environment focus)</li>
        </ul>
      </section>

      {/* Projects Section */}
      <section id="project">
        <h2>Key Projects</h2>
        <ul>
          <li><strong>Professional Web Portfolio:</strong> A responsive React/JSX based showcase.</li>
          <li><strong>Performance Testing (JMeter):</strong> Stress-testing web applications to ensure scalability.</li>
          <li><strong>Weather API Integration:</strong> Real-time data fetching and dynamic UI rendering.</li>
          <li><strong>Network Configuration:</strong> Designing and implementing local area network structures.</li>
        </ul>
      </section>

      {/* Reflection/Vision Section */}
      <section id="reflection">
        <h2>Vision & Reflection</h2>
        
        <h3>A. Technical Foundations</h3>
        <p>I leverage mobile and desktop technologies to analyze user behavior, ensuring my projects meet modern accessibility standards.</p>
        
        <h3>B. Professional Growth</h3>
        <p>The most rewarding challenge has been transitioning from a learner to a builder, translating abstract logic into functional tools.</p>
        
        <h3>C. Future Specialization</h3>
        <p>I am deeply interested in Mobile Development. I aim to bridge the gap between complex backend systems and intuitive mobile interfaces.</p>
        
        <h3>D. Impact Goals</h3>
        <p>My ultimate objective is to develop Health-Tech applications—specifically tools that streamline communication between medical professionals and patients to improve healthcare delivery.</p>
      </section>

      <footer>
        <p>© 2026 Juegos Darymoyd | Aspiring IT Specialist</p>
      </footer>
    </div>
  );
};

export default Portfolio;