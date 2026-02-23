"use client"

import { usePortfolioData } from "@/hooks/use-portfolio-data"
import "../styles/projects.css"

export default function Projects() {
  const { projects } = usePortfolioData()

  return (
    <section id="projects" className="projects fade-in-up">
      <div className="projects-container">
        <div className="section-header fade-in-up">
          <h2>Featured Projects</h2>
          <p>Quality over quantity. Here are some of my best work.</p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <div key={project.id} className="project-card fade-in-up">
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tools">
                  <span className="meta-label">Tools Used:</span>
                  <div className="chip-row">
                    {project.tools.map((tool) => (
                      <span key={tool} className="chip tool-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-tags">
                  <span className="meta-label">Project Tags:</span>
                  <div className="chip-row">
                    {project.projectTags.map((tag) => (
                      <span key={tag} className="chip tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-links">
                  <a href={project.links.live} className="project-button" target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                  <a href={project.links.github} className="project-button ghost" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
