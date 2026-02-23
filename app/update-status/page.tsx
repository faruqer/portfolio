"use client"

import { useMemo, useState } from "react"
import { usePortfolioData } from "@/hooks/use-portfolio-data"
import "../../styles/admin.css"

type ProjectFormState = {
  title: string
  description: string
  tools: string
  projectTags: string
  live: string
  github: string
}

type SkillFormState = {
  category: string
  skills: string
}

const emptyProjectForm: ProjectFormState = {
  title: "",
  description: "",
  tools: "",
  projectTags: "",
  live: "",
  github: "",
}

const emptySkillForm: SkillFormState = {
  category: "",
  skills: "",
}

const splitCsv = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)

export default function UpdateStatusPage() {
  const {
    projects,
    skillCategories,
    addProject,
    updateProject,
    deleteProject,
    addSkillCategory,
    updateSkillCategory,
    deleteSkillCategory,
  } = usePortfolioData()

  const [projectForm, setProjectForm] = useState<ProjectFormState>(emptyProjectForm)
  const [skillForm, setSkillForm] = useState<SkillFormState>(emptySkillForm)

  const [editingProjectId, setEditingProjectId] = useState<string | null>(null)
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null)

  const projectFormTitle = useMemo(() => (editingProjectId ? "Edit Project" : "Add Project"), [editingProjectId])

  const skillFormTitle = useMemo(() => (editingSkillId ? "Edit Skill Category" : "Add Skill Category"), [editingSkillId])

  const handleProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const payload = {
      title: projectForm.title.trim(),
      description: projectForm.description.trim(),
      tools: splitCsv(projectForm.tools),
      projectTags: splitCsv(projectForm.projectTags).map((tag) => (tag.startsWith("#") ? tag : `#${tag}`)),
      links: {
        live: projectForm.live.trim() || "#",
        github: projectForm.github.trim() || "#",
      },
    }

    if (!payload.title || !payload.description) return

    if (editingProjectId) {
      updateProject(editingProjectId, payload)
      setEditingProjectId(null)
    } else {
      addProject(payload)
    }

    setProjectForm(emptyProjectForm)
  }

  const handleSkillSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const payload = {
      category: skillForm.category.trim(),
      skills: splitCsv(skillForm.skills),
    }

    if (!payload.category || payload.skills.length === 0) return

    if (editingSkillId) {
      updateSkillCategory(editingSkillId, payload)
      setEditingSkillId(null)
    } else {
      addSkillCategory(payload)
    }

    setSkillForm(emptySkillForm)
  }

  return (
    <main className="admin-page">
      <div className="admin-container">
        <header className="admin-header">
          <h1>Update Status Portal</h1>
          <p>Add, edit, and delete your Projects and Skills without hardcoding.</p>
          <a href="/" className="admin-home-link">
            ← Back to Portfolio
          </a>
        </header>

        <section className="admin-section">
          <h2>{projectFormTitle}</h2>
          <form className="admin-form" onSubmit={handleProjectSubmit}>
            <input
              type="text"
              placeholder="Project title"
              value={projectForm.title}
              onChange={(event) => setProjectForm((previous) => ({ ...previous, title: event.target.value }))}
              required
            />
            <textarea
              placeholder="Project description"
              value={projectForm.description}
              onChange={(event) => setProjectForm((previous) => ({ ...previous, description: event.target.value }))}
              rows={3}
              required
            />
            <input
              type="text"
              placeholder="Tools (comma separated)"
              value={projectForm.tools}
              onChange={(event) => setProjectForm((previous) => ({ ...previous, tools: event.target.value }))}
            />
            <input
              type="text"
              placeholder="Tags (comma separated, e.g. #backend,#app)"
              value={projectForm.projectTags}
              onChange={(event) => setProjectForm((previous) => ({ ...previous, projectTags: event.target.value }))}
            />
            <div className="admin-form-row">
              <input
                type="text"
                placeholder="Live demo URL"
                value={projectForm.live}
                onChange={(event) => setProjectForm((previous) => ({ ...previous, live: event.target.value }))}
              />
              <input
                type="text"
                placeholder="GitHub URL"
                value={projectForm.github}
                onChange={(event) => setProjectForm((previous) => ({ ...previous, github: event.target.value }))}
              />
            </div>
            <div className="admin-action-row">
              <button type="submit" className="admin-btn primary">
                {editingProjectId ? "Update Project" : "Add Project"}
              </button>
              {editingProjectId && (
                <button
                  type="button"
                  className="admin-btn"
                  onClick={() => {
                    setEditingProjectId(null)
                    setProjectForm(emptyProjectForm)
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          <div className="admin-list">
            {projects.map((project) => (
              <article key={project.id} className="admin-card">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="admin-card-actions">
                  <button
                    type="button"
                    className="admin-btn"
                    onClick={() => {
                      setEditingProjectId(project.id)
                      setProjectForm({
                        title: project.title,
                        description: project.description,
                        tools: project.tools.join(", "),
                        projectTags: project.projectTags.join(", "),
                        live: project.links.live,
                        github: project.links.github,
                      })
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="admin-btn danger"
                    onClick={() => deleteProject(project.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="admin-section">
          <h2>{skillFormTitle}</h2>
          <form className="admin-form" onSubmit={handleSkillSubmit}>
            <input
              type="text"
              placeholder="Category name"
              value={skillForm.category}
              onChange={(event) => setSkillForm((previous) => ({ ...previous, category: event.target.value }))}
              required
            />
            <input
              type="text"
              placeholder="Skills (comma separated)"
              value={skillForm.skills}
              onChange={(event) => setSkillForm((previous) => ({ ...previous, skills: event.target.value }))}
              required
            />
            <div className="admin-action-row">
              <button type="submit" className="admin-btn primary">
                {editingSkillId ? "Update Category" : "Add Category"}
              </button>
              {editingSkillId && (
                <button
                  type="button"
                  className="admin-btn"
                  onClick={() => {
                    setEditingSkillId(null)
                    setSkillForm(emptySkillForm)
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          <div className="admin-list">
            {skillCategories.map((category) => (
              <article key={category.id} className="admin-card">
                <div>
                  <h3>{category.category}</h3>
                  <p>{category.skills.join(", ")}</p>
                </div>
                <div className="admin-card-actions">
                  <button
                    type="button"
                    className="admin-btn"
                    onClick={() => {
                      setEditingSkillId(category.id)
                      setSkillForm({
                        category: category.category,
                        skills: category.skills.join(", "),
                      })
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="admin-btn danger"
                    onClick={() => deleteSkillCategory(category.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
