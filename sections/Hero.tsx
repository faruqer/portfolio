"use client"

import "../styles/hero.css"

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="hero fade-in-up">
      <div className="hero-container">
        <div className="hero-content fade-in-up">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Osama</span>
          </h1>
          <p className="hero-subtitle">A Full Stack and Mobile Developer specializing in Secure Application Development</p>
          <p className="hero-description">
            I build scalable, secure web and mobile applications that solve complex problems with elegant, user-focused solutions.
          </p>

          {/* <div className="tech-stack">
            <span className="tech-badge">React</span>
            <span className="tech-badge">Node.js</span>
            <span className="tech-badge">Django</span>
            <span className="tech-badge">MongoDB</span>
            <span className="tech-badge">Security</span>
          </div> */}

          <div className="cta-buttons">
            <button className="btn btn-primary" onClick={scrollToProjects}>
              View Projects
            </button>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        <div className="hero-visual fade-in">
          <div className="code-window">
            <div className="window-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <pre className="code-content">{`const developer = {
  name: "Osama",
  role: "Full Stack Developer",
  stack: ["React js","Next js", "Node js", "Django", "JavaScript"],
  principles: ["Security First", "Clean Architecture", "Performance"],
  build(product) {
         return "Shipped " + product + " with speed, stability, and secure defaults.";
  },
};

const result = developer.build("modern web apps");
console.log(result);`}</pre>
          </div>
        </div>
      </div>
    </section>
  )
}
