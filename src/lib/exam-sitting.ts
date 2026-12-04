import { getModule } from "@/content/registry"
import {
  MOCK_MODULE_ORDER,
  getModuleSpec,
  resolveExamSpec,
  parseOverridesFromStorage,
  type ExamSpec,
} from "@/lib/exam-spec"
import { storageKeys } from "@/lib/storage"
import { notifyLocalStorageWrite } from "@/lib/sync"
import type { ModuleId, Question } from "@/lib/types"

export type SittingMode = "module" | "mock"

export type MockModuleState = {
  moduleId: ModuleId
  questionIds: string[]
  endsAt: number | null
  answers: Record<string, string | null>
  marked: string[]
  locked: boolean
  configuredCount: number
}

export type ActiveSitting = {
  id: string
  mode: SittingMode
  moduleId?: ModuleId
  questionIds: string[]
  endsAt: number
  answers: Record<string, string | null>
  marked: string[]
  currentIndex: number
  submitted: boolean
  configuredCount: number
  modules?: MockModuleState[]
  currentModuleIndex?: number
}

export type ExamReviewPayload = {
  at: string
  score: number
  total: number
  moduleId?: ModuleId
  items: {
    questionId: string
    choiceId: string | null
    correctChoiceId: string
  }[]
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(key, JSON.stringify(value))
  notifyLocalStorageWrite()
}

export function loadExamSpecOverrides(): ExamSpec {
  const raw = readJson<unknown>(storageKeys.examSpecOverrides, null)
  const overrides = parseOverridesFromStorage(raw)
  return resolveExamSpec(overrides ?? undefined)
}

export function saveExamSpecOverrides(
  overrides: ReturnType<typeof parseOverridesFromStorage>,
) {
  if (!overrides) {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(storageKeys.examSpecOverrides)
      notifyLocalStorageWrite()
    }
    return
  }
  writeJson(storageKeys.examSpecOverrides, overrides)
}

export function loadActiveSitting(): ActiveSitting | null {
  const value = readJson<ActiveSitting | null>(storageKeys.activeSitting, null)
  if (!value || typeof value.id !== "string") return null
  return value
}

export function saveActiveSitting(sitting: ActiveSitting | null) {
  if (!sitting) {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(storageKeys.activeSitting)
      notifyLocalStorageWrite()
    }
    return
  }
  writeJson(storageKeys.activeSitting, sitting)
}

export function saveLastExamReview(payload: ExamReviewPayload) {
  writeJson(storageKeys.lastExamReview, payload)
}

export function loadLastExamReview(): ExamReviewPayload | null {
  return readJson<ExamReviewPayload | null>(storageKeys.lastExamReview, null)
}

function shuffleIds(ids: string[]): string[] {
  const next = [...ids]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

export function pickQuestionIds(
  moduleId: ModuleId,
  configuredCount: number,
): { questionIds: string[]; configuredCount: number; bankSize: number } {
  const mod = getModule(moduleId)
  const bank = mod?.questions.map((q) => q.id) ?? []
  const bankSize = bank.length
  if (bankSize === 0) {
    return { questionIds: [], configuredCount, bankSize: 0 }
  }
  const take = Math.min(configuredCount, bankSize)
  const questionIds = shuffleIds(bank).slice(0, take)
  return { questionIds, configuredCount, bankSize }
}

export function createModuleSitting(
  moduleId: ModuleId,
  spec: ExamSpec,
): ActiveSitting {
  const { questionCount, minutes } = getModuleSpec(moduleId, spec)
  const picked = pickQuestionIds(moduleId, questionCount)
  return {
    id: crypto.randomUUID(),
    mode: "module",
    moduleId,
    questionIds: picked.questionIds,
    endsAt: Date.now() + minutes * 60 * 1000,
    answers: {},
    marked: [],
    currentIndex: 0,
    submitted: false,
    configuredCount: picked.configuredCount,
  }
}

export function createMockSitting(spec: ExamSpec): ActiveSitting {
  const modules: MockModuleState[] = MOCK_MODULE_ORDER.map((moduleId) => {
    const { questionCount } = getModuleSpec(moduleId, spec)
    const picked = pickQuestionIds(moduleId, questionCount)
    return {
      moduleId,
      questionIds: picked.questionIds,
      endsAt: null,
      answers: {},
      marked: [],
      locked: false,
      configuredCount: picked.configuredCount,
    }
  })
  const first = modules[0]
  const firstMinutes = getModuleSpec(first.moduleId, spec).minutes
  first.endsAt = Date.now() + firstMinutes * 60 * 1000
  return {
    id: crypto.randomUUID(),
    mode: "mock",
    questionIds: [],
    endsAt: first.endsAt,
    answers: {},
    marked: [],
    currentIndex: 0,
    submitted: false,
    configuredCount: 0,
    modules,
    currentModuleIndex: 0,
  }
}

export function sittingMatchesModule(
  sitting: ActiveSitting | null,
  moduleId: ModuleId,
): boolean {
  return (
    sitting !== null &&
    sitting.mode === "module" &&
    !sitting.submitted &&
    sitting.moduleId === moduleId
  )
}

export function sittingMatchesMock(sitting: ActiveSitting | null): boolean {
  return sitting !== null && sitting.mode === "mock" && !sitting.submitted
}

export function getMockModuleState(
  sitting: ActiveSitting,
): MockModuleState | null {
  if (sitting.mode !== "mock" || !sitting.modules) return null
  const index = sitting.currentModuleIndex ?? 0
  return sitting.modules[index] ?? null
}

export function lockModuleAndAdvance(
  sitting: ActiveSitting,
  spec: ExamSpec,
): ActiveSitting {
  if (sitting.mode !== "mock" || !sitting.modules) return sitting
  const index = sitting.currentModuleIndex ?? 0
  const modules = sitting.modules.map((m, i) =>
    i === index ? { ...m, locked: true } : m,
  )
  const nextIndex = index + 1
  if (nextIndex >= modules.length) {
    return { ...sitting, modules, submitted: true }
  }
  const next = modules[nextIndex]
  const minutes = getModuleSpec(next.moduleId, spec).minutes
  modules[nextIndex] = {
    ...next,
    endsAt: Date.now() + minutes * 60 * 1000,
  }
  return {
    ...sitting,
    modules,
    currentModuleIndex: nextIndex,
    currentIndex: 0,
    endsAt: modules[nextIndex].endsAt ?? sitting.endsAt,
  }
}

export function scoreAnswers(
  questionIds: string[],
  answers: Record<string, string | null>,
  getQuestion: (id: string) => Question | null,
): { score: number; total: number; items: ExamReviewPayload["items"] } {
  const items: ExamReviewPayload["items"] = []
  let score = 0
  for (const questionId of questionIds) {
    const question = getQuestion(questionId)
    if (!question) continue
    const choiceId = answers[questionId] ?? null
    const correct = choiceId === question.correctChoiceId
    if (correct) score += 1
    items.push({
      questionId,
      choiceId,
      correctChoiceId: question.correctChoiceId,
    })
  }
  return { score, total: items.length, items }
}

export function remainingMs(endsAt: number, now = Date.now()): number {
  return Math.max(0, endsAt - now)
}

export function formatRemaining(ms: number): string {
  const totalSec = Math.ceil(ms / 1000)
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m}:${s.toString().padStart(2, "0")}`
}

export function bankShortfallNote(
  bankSize: number,
  configuredCount: number,
): string | null {
  if (bankSize >= configuredCount) return null
  return `This bank has ${bankSize} of ${configuredCount} configured items. No filler questions were added.`
}