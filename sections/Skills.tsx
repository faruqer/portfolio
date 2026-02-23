"use client"

import "../styles/skills.css"
import { usePortfolioData } from "@/hooks/use-portfolio-data"

export default function Skills() {
  const { skillCategories } = usePortfolioData()
  return (
    <section id="skills" className="skills fade-in-up">
      <div className="skills-container">
        <div className="section-header fade-in-up">
          <h2>Skills & Technologies</h2>
          <p>Tools and technologies I work and worked with.</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={category.id} className="skill-category fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <h3>{category.category}</h3>
              <ul className="skill-list">
                {category.skills.map((skill) => (
                  <li key={skill} className="skill-item">
                    <span className="skill-dot"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
