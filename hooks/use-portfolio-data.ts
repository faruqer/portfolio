"use client"

import { useEffect, useState } from "react"
import { defaultProjects, defaultSkillCategories, type Project, type SkillCategory } from "@/lib/portfolio-data"

type PortfolioStorePayload = {
  projects: Project[]
  skillCategories: SkillCategory[]
}

export function usePortfolioData() {
  const [projects, setProjects] = useState<Project[]>(defaultProjects)
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>(defaultSkillCategories)

  const persistPortfolio = async (payload: PortfolioStorePayload) => {
    try {
      await fetch("/api/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })
    } catch {}
  }

  useEffect(() => {
    let isMounted = true

    const loadPortfolio = async () => {
      try {
        const response = await fetch("/api/portfolio", { cache: "no-store" })
        if (!response.ok) return

        const payload = (await response.json()) as Partial<PortfolioStorePayload>
        if (!isMounted) return

        if (Array.isArray(payload.projects)) {
          setProjects(payload.projects)
        }

        if (Array.isArray(payload.skillCategories)) {
          setSkillCategories(payload.skillCategories)
        }
      } catch {}
    }

    loadPortfolio()

    return () => {
      isMounted = false
    }
  }, [])

  const persistWith = (nextProjects: Project[], nextSkillCategories: SkillCategory[]) => {
    void persistPortfolio({
      projects: nextProjects,
      skillCategories: nextSkillCategories,
    })
  }

  const addProject = (project: Omit<Project, "id">) => {
    const newProject: Project = {
      ...project,
      id: crypto.randomUUID(),
    }

    const nextProjects = [newProject, ...projects]
    setProjects(nextProjects)
    persistWith(nextProjects, skillCategories)
  }

  const updateProject = (id: string, updates: Omit<Project, "id">) => {
    const nextProjects = projects.map((project) => (project.id === id ? { ...project, ...updates } : project))
    setProjects(nextProjects)
    persistWith(nextProjects, skillCategories)
  }

  const deleteProject = (id: string) => {
    const nextProjects = projects.filter((project) => project.id !== id)
    setProjects(nextProjects)
    persistWith(nextProjects, skillCategories)
  }

  const addSkillCategory = (category: Omit<SkillCategory, "id">) => {
    const newCategory: SkillCategory = {
      ...category,
      id: crypto.randomUUID(),
    }

    const nextSkillCategories = [newCategory, ...skillCategories]
    setSkillCategories(nextSkillCategories)
    persistWith(projects, nextSkillCategories)
  }

  const updateSkillCategory = (id: string, updates: Omit<SkillCategory, "id">) => {
    const nextSkillCategories = skillCategories.map((category) =>
      category.id === id ? { ...category, ...updates } : category
    )
    setSkillCategories(nextSkillCategories)
    persistWith(projects, nextSkillCategories)
  }

  const deleteSkillCategory = (id: string) => {
    const nextSkillCategories = skillCategories.filter((category) => category.id !== id)
    setSkillCategories(nextSkillCategories)
    persistWith(projects, nextSkillCategories)
  }

  return {
    projects,
    skillCategories,
    addProject,
    updateProject,
    deleteProject,
    addSkillCategory,
    updateSkillCategory,
    deleteSkillCategory,
  }
}
