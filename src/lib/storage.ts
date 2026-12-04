import { formatLocalDate, nextStreak } from "./progress"
import { notifyLocalStorageWrite } from "./sync"
import type {
  Attempt,
  ExamResult,
  LessonRef,
  ModuleId,
  PlannerOverride,
  StreakState,
} from "./types"

export const STORAGE_PREFIX = "exam-practice:"

export const storageKeys = {
  completedLessons: `${STORAGE_PREFIX}completed-lessons`,
  lastLesson: `${STORAGE_PREFIX}last-lesson`,
  answers: `${STORAGE_PREFIX}answers`,
  bookmarks: `${STORAGE_PREFIX}bookmarks`,
  mistakes: `${STORAGE_PREFIX}mistakes`,
  examResults: `${STORAGE_PREFIX}exam-results`,
  streak: `${STORAGE_PREFIX}streak`,
  plannerOverrides: `${STORAGE_PREFIX}planner-overrides`,
  theme: `${STORAGE_PREFIX}theme`,
  examSpecOverrides: `${STORAGE_PREFIX}exam-spec-overrides`,
  activeSitting: `${STORAGE_PREFIX}active-sitting`,
  lastExamReview: `${STORAGE_PREFIX}last-exam-review`,
} as const

const moduleIds: ModuleId[] = [
  "basic-abstract",
  "reading",
  "grammar",
  "advanced-abstract",
  "management",
  "numerical",
  "analytical",
  "general-info",
]

function isModuleId(value: string): value is ModuleId {
  return moduleIds.includes(value as ModuleId)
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

export interface ProgressStore {
  listCompletedLessons(): string[]
  isLessonComplete(lessonId: string): boolean
  markLessonComplete(lessonId: string): void
  getLastLesson(): LessonRef | null
  setLastLesson(ref: LessonRef): void
  listAttempts(): Attempt[]
  recordAttempt(attempt: Attempt): void
  listBookmarks(): string[]
  toggleBookmark(questionId: string): boolean
  listMistakes(): string[]
  recordMistake(questionId: string): void
  clearMistake(questionId: string): void
  listExamResults(): ExamResult[]
  saveExamResult(result: ExamResult): void
  getStreak(): StreakState
  touchStreak(today?: string): StreakState
  listPlannerOverrides(): PlannerOverride[]
  setPlannerOverrides(overrides: PlannerOverride[]): void
}

function readLessonRef(): LessonRef | null {
  const value = readJson<LessonRef | null>(storageKeys.lastLesson, null)
  if (!value || typeof value.lessonId !== "string") return null
  if (!isModuleId(value.moduleId)) return null
  return value
}

export const localProgressStore: ProgressStore = {
  listCompletedLessons() {
    const ids = readJson<unknown>(storageKeys.completedLessons, [])
    return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : []
  },
  isLessonComplete(lessonId) {
    return this.listCompletedLessons().includes(lessonId)
  },
  markLessonComplete(lessonId) {
    const ids = new Set(this.listCompletedLessons())
    ids.add(lessonId)
    writeJson(storageKeys.completedLessons, [...ids])
  },
  getLastLesson: readLessonRef,
  setLastLesson(ref) {
    writeJson(storageKeys.lastLesson, ref)
  },
  listAttempts() {
    const attempts = readJson<unknown>(storageKeys.answers, [])
    return Array.isArray(attempts) ? (attempts as Attempt[]) : []
  },
  recordAttempt(attempt) {
    writeJson(storageKeys.answers, [...this.listAttempts(), attempt])
  },
  listBookmarks() {
    const ids = readJson<unknown>(storageKeys.bookmarks, [])
    return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : []
  },
  toggleBookmark(questionId) {
    const ids = new Set(this.listBookmarks())
    const next = !ids.has(questionId)
    if (next) ids.add(questionId)
    else ids.delete(questionId)
    writeJson(storageKeys.bookmarks, [...ids])
    return next
  },
  listMistakes() {
    const ids = readJson<unknown>(storageKeys.mistakes, [])
    return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : []
  },
  recordMistake(questionId) {
    const ids = new Set(this.listMistakes())
    ids.add(questionId)
    writeJson(storageKeys.mistakes, [...ids])
  },
  clearMistake(questionId) {
    writeJson(
      storageKeys.mistakes,
      this.listMistakes().filter((id) => id !== questionId),
    )
  },
  listExamResults() {
    const results = readJson<unknown>(storageKeys.examResults, [])
    return Array.isArray(results) ? (results as ExamResult[]) : []
  },
  saveExamResult(result) {
    writeJson(storageKeys.examResults, [...this.listExamResults(), result])
  },
  getStreak() {
    const streak = readJson<StreakState>(storageKeys.streak, {
      count: 0,
      lastStudyDate: null,
    })
    if (!streak || typeof streak.count !== "number") {
      return { count: 0, lastStudyDate: null }
    }
    return streak
  },
  touchStreak(today = formatLocalDate(new Date())) {
    const next = nextStreak(this.getStreak(), today)
    writeJson(storageKeys.streak, next)
    return next
  },
  listPlannerOverrides() {
    const overrides = readJson<unknown>(storageKeys.plannerOverrides, [])
    return Array.isArray(overrides) ? (overrides as PlannerOverride[]) : []
  },
  setPlannerOverrides(overrides) {
    writeJson(storageKeys.plannerOverrides, overrides)
  },
}

export type PlannerSlot = ModuleId | "review" | "rest"

export const DEFAULT_PLANNER_SLOTS: PlannerSlot[] = [
  "basic-abstract",
  "reading",
  "grammar",
  "advanced-abstract",
  "management",
  "review",
  "rest",
]

export type PlannerWeekState = {
  slots: PlannerSlot[]
  goalMinutes: number
  doneDates: string[]
}

const plannerWeekKey = `${STORAGE_PREFIX}planner-week`
const masteredKey = `${STORAGE_PREFIX}mastered`
const examDetailKey = `${STORAGE_PREFIX}exam-detail`

const plannerSlots = new Set<string>([
  ...moduleIds,
  "review",
  "rest",
])

function isPlannerSlot(value: string): value is PlannerSlot {
  return plannerSlots.has(value)
}

export function readPlannerWeek(): PlannerWeekState {
  const fallback: PlannerWeekState = {
    slots: [...DEFAULT_PLANNER_SLOTS],
    goalMinutes: 25,
    doneDates: [],
  }
  const parsed = readJson<PlannerWeekState | null>(plannerWeekKey, null)
  if (!parsed || !Array.isArray(parsed.slots) || parsed.slots.length !== 7) {
    return fallback
  }
  const slots = parsed.slots.filter((slot) => typeof slot === "string" && isPlannerSlot(slot))
  if (slots.length !== 7) return fallback
  const goal =
    typeof parsed.goalMinutes === "number" && parsed.goalMinutes > 0
      ? Math.round(parsed.goalMinutes)
      : 25
  const doneDates = Array.isArray(parsed.doneDates)
    ? parsed.doneDates.filter((date) => typeof date === "string")
    : []
  return { slots, goalMinutes: goal, doneDates }
}

export function writePlannerWeek(state: PlannerWeekState) {
  writeJson(plannerWeekKey, state)
}

export function listMastered(): string[] {
  const ids = readJson<unknown>(masteredKey, [])
  return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : []
}

export function setMastered(questionId: string, mastered: boolean) {
  const ids = new Set(listMastered())
  if (mastered) ids.add(questionId)
  else ids.delete(questionId)
  writeJson(masteredKey, [...ids])
}

export type ExamTopicStat = {
  moduleId: ModuleId
  topic: string
  correct: number
  incorrect: number
  blank: number
}

export type ExamDifficultyStat = {
  difficulty: string
  correct: number
  incorrect: number
  blank: number
}

export type ExamDetail = {
  id: string
  at: string
  kind: "module" | "mock"
  moduleId?: ModuleId
  score: number
  total: number
  correct: number
  incorrect: number
  blank: number
  accuracy: number
  timeUsedSeconds: number
  averageSeconds: number
  byTopic: ExamTopicStat[]
  byDifficulty: ExamDifficultyStat[]
  recommendation: {
    moduleId: ModuleId
    lessonId: string
    title: string
    topic: string
  } | null
}

export function readExamDetail(): ExamDetail | null {
  const value = readJson<ExamDetail | null>(examDetailKey, null)
  if (!value || typeof value.id !== "string" || typeof value.score !== "number") {
    return null
  }
  return value
}

export function writeExamDetail(detail: ExamDetail) {
  writeJson(examDetailKey, detail)
}
