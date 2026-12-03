import type {
  Attempt,
  ExamResult,
  Lesson,
  LessonRef,
  Module,
  ModuleId,
  ProgressSnapshot,
  StreakState,
} from "./types"

export function formatLocalDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${date.getFullYear()}-${month}-${day}`
}

export function previousDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number)
  return formatLocalDate(new Date(year, month - 1, day - 1))
}

export function nextStreak(prev: StreakState, today: string): StreakState {
  if (prev.lastStudyDate === today) return prev
  if (prev.lastStudyDate && prev.lastStudyDate === previousDate(today)) {
    return { count: prev.count + 1, lastStudyDate: today }
  }
  return { count: 1, lastStudyDate: today }
}

export function orderedLessons(modules: Module[]): Lesson[] {
  return modules.flatMap((mod) =>
    [...mod.lessons].sort((a, b) => a.order - b.order),
  )
}

function accuracyOf(attempts: Attempt[]): number {
  if (attempts.length === 0) return 0
  const correct = attempts.filter((attempt) => attempt.correct).length
  return Math.round((correct / attempts.length) * 100)
}

export function deriveProgress(input: {
  modules: Module[]
  completedLessonIds: string[]
  attempts: Attempt[]
  examResults: ExamResult[]
  streak: StreakState
}): ProgressSnapshot {
  const completed = new Set(input.completedLessonIds)
  const lessons = orderedLessons(input.modules)
  const lessonIds = new Set(lessons.map((lesson) => lesson.id))
  const lessonsDone = [...completed].filter((id) => lessonIds.has(id)).length

  let topicsLeft = 0
  for (const mod of input.modules) {
    for (const topic of mod.topics) {
      const topicLessons = mod.lessons.filter((lesson) => lesson.topic === topic)
      if (topicLessons.length === 0) continue
      const done = topicLessons.every((lesson) => completed.has(lesson.id))
      if (!done) topicsLeft += 1
    }
  }

  const answered = new Set(input.attempts.map((attempt) => attempt.questionId))
  const perModule = input.modules.map((mod) => {
    const moduleAttempts = input.attempts.filter(
      (attempt) => attempt.moduleId === mod.id,
    )
    const moduleLessons = mod.lessons.length
    return {
      moduleId: mod.id,
      title: mod.title,
      lessonsDone: mod.lessons.filter((lesson) => completed.has(lesson.id))
        .length,
      lessonsTotal: moduleLessons,
      questionsAnswered: new Set(
        moduleAttempts.map((attempt) => attempt.questionId),
      ).size,
      accuracy: accuracyOf(moduleAttempts),
    }
  })

  const scored = perModule.filter((row) => row.questionsAnswered > 0)
  let strongest: ModuleId | null = null
  let weakest: ModuleId | null = null
  for (const row of scored) {
    if (!strongest) strongest = row.moduleId
    if (!weakest) weakest = row.moduleId
    const strongRow = perModule.find((item) => item.moduleId === strongest)
    const weakRow = perModule.find((item) => item.moduleId === weakest)
    if (strongRow && row.accuracy > strongRow.accuracy) strongest = row.moduleId
    if (weakRow && row.accuracy < weakRow.accuracy) weakest = row.moduleId
  }

  const next = lessons.find((lesson) => !completed.has(lesson.id))

  return {
    lessonsDone,
    lessonsTotal: lessons.length,
    topicsLeft,
    questionsAnswered: answered.size,
    accuracy: accuracyOf(input.attempts),
    streak: input.streak.count,
    strongestSubject: strongest,
    weakestSubject: weakest,
    recentResults: [...input.examResults].slice(-3).reverse(),
    recommendedLesson: next
      ? { moduleId: next.moduleId, lessonId: next.id }
      : null,
    perModule,
  }
}

export function continueTarget(
  modules: Module[],
  completedIds: string[],
  last: LessonRef | null,
): LessonRef | null {
  const completed = new Set(completedIds)
  const lessons = orderedLessons(modules)
  const known = new Set(lessons.map((lesson) => lesson.id))
  if (
    last &&
    known.has(last.lessonId) &&
    !completed.has(last.lessonId)
  ) {
    return last
  }
  const snapshot = deriveProgress({
    modules,
    completedLessonIds: completedIds,
    attempts: [],
    examResults: [],
    streak: { count: 0, lastStudyDate: null },
  })
  if (snapshot.recommendedLesson) return snapshot.recommendedLesson
  if (last && known.has(last.lessonId)) return last
  const first = lessons[0]
  return first ? { moduleId: first.moduleId, lessonId: first.id } : null
}
