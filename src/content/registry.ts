import { advancedAbstract } from "./advanced-abstract"
import { analytical } from "./analytical"
import { basicAbstract } from "./basic-abstract"
import { generalInfo } from "./general-info"
import { grammar } from "./grammar"
import { management } from "./management"
import { numerical } from "./numerical"
import { reading } from "./reading"
import type { Lesson, Module, ModuleId, Question } from "@/lib/types"

const modules: Module[] = [
  basicAbstract,
  reading,
  grammar,
  advancedAbstract,
  management,
  numerical,
  analytical,
  generalInfo,
]

const moduleIds = new Set<ModuleId>(modules.map((mod) => mod.id))

export function isModuleId(value: string): value is ModuleId {
  return moduleIds.has(value as ModuleId)
}

export function listModules(): Module[] {
  return modules
}

export function getModule(id: string): Module | null {
  return modules.find((mod) => mod.id === id) ?? null
}

export function getLesson(moduleId: string, lessonId?: string): Lesson | null {
  if (lessonId === undefined) {
    for (const mod of modules) {
      const lesson = mod.lessons.find((item) => item.id === moduleId)
      if (lesson) return lesson
    }
    return null
  }
  return (
    getModule(moduleId)?.lessons.find((lesson) => lesson.id === lessonId) ??
    null
  )
}

export function getQuestion(id: string): Question | null {
  for (const mod of modules) {
    const question = mod.questions.find((item) => item.id === id)
    if (question) return question
  }
  return null
}
