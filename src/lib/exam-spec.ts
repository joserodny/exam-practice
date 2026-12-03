import type { ModuleId } from "@/lib/types"

export const MOCK_MODULE_ORDER: ModuleId[] = [
  "basic-abstract",
  "reading",
  "advanced-abstract",
  "grammar",
  "management",
]

export const CSC_MODULE_ORDER: ModuleId[] = [
  "grammar",
  "reading",
  "numerical",
  "analytical",
  "general-info",
]

export type ModuleExamSpec = {
  questionCount: number
  minutes: number
}

export type ExamSpec = Record<ModuleId, ModuleExamSpec>

export const DEFAULT_EXAM_SPEC: ExamSpec = {
  "basic-abstract": { questionCount: 50, minutes: 15 },
  reading: { questionCount: 25, minutes: 12 },
  "advanced-abstract": { questionCount: 20, minutes: 10 },
  grammar: { questionCount: 25, minutes: 10 },
  management: { questionCount: 30, minutes: 13 },
  numerical: { questionCount: 25, minutes: 15 },
  analytical: { questionCount: 25, minutes: 15 },
  "general-info": { questionCount: 20, minutes: 10 },
}

export function getModuleSpec(id: ModuleId, spec: ExamSpec): ModuleExamSpec {
  return spec[id] ?? DEFAULT_EXAM_SPEC[id]
}

export function totalQuestions(spec: ExamSpec): number {
  return MOCK_MODULE_ORDER.reduce(
    (sum, id) => sum + getModuleSpec(id, spec).questionCount,
    0,
  )
}

export function totalMinutes(spec: ExamSpec): number {
  return MOCK_MODULE_ORDER.reduce(
    (sum, id) => sum + getModuleSpec(id, spec).minutes,
    0,
  )
}

export type ExamSpecOverrides = Partial<Record<ModuleId, Partial<ModuleExamSpec>>>

function parsePositiveInt(value: unknown): number | null {
  if (value === "" || value === null || value === undefined) return null
  const n =
    typeof value === "number"
      ? value
      : typeof value === "string"
        ? Number.parseInt(value, 10)
        : NaN
  if (!Number.isFinite(n) || n < 1 || !Number.isInteger(n)) return null
  return n
}

export function resolveExamSpec(overrides: ExamSpecOverrides = {}): ExamSpec {
  const spec = { ...DEFAULT_EXAM_SPEC }
  for (const id of MOCK_MODULE_ORDER) {
    const patch = overrides[id]
    if (!patch) continue
    const questionCount =
      parsePositiveInt(patch.questionCount) ?? spec[id].questionCount
    const minutes = parsePositiveInt(patch.minutes) ?? spec[id].minutes
    spec[id] = { questionCount, minutes }
  }
  return spec
}

export function parseOverridesFromStorage(
  raw: unknown,
): ExamSpecOverrides | null {
  if (!raw || typeof raw !== "object") return null
  const next: ExamSpecOverrides = {}
  for (const id of MOCK_MODULE_ORDER) {
    const entry = (raw as Record<string, unknown>)[id]
    if (!entry || typeof entry !== "object") continue
    const q = parsePositiveInt((entry as ModuleExamSpec).questionCount)
    const m = parsePositiveInt((entry as ModuleExamSpec).minutes)
    const patch: Partial<ModuleExamSpec> = {}
    if (q !== null) patch.questionCount = q
    if (m !== null) patch.minutes = m
    if (Object.keys(patch).length > 0) next[id] = patch
  }
  return Object.keys(next).length > 0 ? next : null
}