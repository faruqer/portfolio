import { promises as fs } from "node:fs"
import path from "node:path"
import { NextResponse } from "next/server"
import { defaultProjects, defaultSkillCategories, type Project, type SkillCategory } from "@/lib/portfolio-data"

type PortfolioStore = {
  projects: Project[]
  skillCategories: SkillCategory[]
}

const dataFilePath = path.join(process.cwd(), "data", "portfolio-data.json")

const defaultStore: PortfolioStore = {
  projects: defaultProjects,
  skillCategories: defaultSkillCategories,
}

async function ensureDataFile() {
  const directory = path.dirname(dataFilePath)
  await fs.mkdir(directory, { recursive: true })

  try {
    await fs.access(dataFilePath)
  } catch {
    await fs.writeFile(dataFilePath, JSON.stringify(defaultStore, null, 2), "utf8")
  }
}

async function readStore(): Promise<PortfolioStore> {
  await ensureDataFile()

  try {
    const raw = await fs.readFile(dataFilePath, "utf8")
    const parsed = JSON.parse(raw) as Partial<PortfolioStore>

    return {
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaultProjects,
      skillCategories: Array.isArray(parsed.skillCategories)
        ? parsed.skillCategories
        : defaultSkillCategories,
    }
  } catch {
    return defaultStore
  }
}

async function writeStore(payload: PortfolioStore) {
  await ensureDataFile()
  await fs.writeFile(dataFilePath, JSON.stringify(payload, null, 2), "utf8")
}

export async function GET() {
  const store = await readStore()
  return NextResponse.json(store)
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<PortfolioStore>

    if (!Array.isArray(payload.projects) || !Array.isArray(payload.skillCategories)) {
      return NextResponse.json({ message: "Invalid payload" }, { status: 400 })
    }

    const nextStore: PortfolioStore = {
      projects: payload.projects,
      skillCategories: payload.skillCategories,
    }

    await writeStore(nextStore)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ message: "Unable to save portfolio data" }, { status: 500 })
  }
}
