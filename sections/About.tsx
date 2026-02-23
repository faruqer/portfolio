"use client"

import "../styles/about.css"

export default function About() {
  return (
    <section id="about" className="about fade-in-up">
      <div className="about-container">
        <div className="section-header fade-in-up">
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-text fade-in-up">
            <h3>Who I Am</h3>
            <p>
              I'm a passionate developer who loves turning ideas into fast, accessible products. I care deeply about
              clean architecture, performance, and security that feel natural and intuitive.
            </p>
            <p>
              With years of experience building web applications and securing them, I've had the opportunity to work with startups,
              agencies, and individuals. Each experience has shaped my approach to problem-solving and software
              design.
            </p>
            <p>
              Currently, I'm exploring AI integration, performance optimization, and exploring new frameworks. When I'm
              not coding, you'll find me reading, researching, or experimenting with side
              projects.
            </p>
          </div>

          <div className="about-stats fade-in">
            <div className="stat">
              <h4>3+</h4>
              <p>Years Experience</p>
            </div>
            <div className="stat">
              <h4>20+</h4>
              <p>Projects Completed</p>
            </div>
            <div className="stat">
              <h4>8+</h4>
              <p>Happy Clients</p>
            </div>
            <div className="stat">
              <h4>100%</h4>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
