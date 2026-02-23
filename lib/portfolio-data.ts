export type Project = {
  id: string
  title: string
  description: string
  tools: string[]
  projectTags: string[]
  links: {
    live: string
    github: string
  }
}

export type SkillCategory = {
  id: string
  category: string
  skills: string[]
}

export const defaultProjects: Project[] = [
  
]

export const defaultSkillCategories: SkillCategory[] = [
  
]
