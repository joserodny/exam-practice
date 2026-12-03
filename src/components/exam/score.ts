import type { ExamDetail } from "@/lib/storage"
import type { Difficulty, ModuleId, Question } from "@/lib/types"

export type LessonPointer = {
  id: string
  moduleId: ModuleId
  topic: string
  title: string
}

export function summarizeExam(input: {
  id: string
  at: string
  kind: "module" | "mock"
  moduleId?: ModuleId
  questions: Question[]
  answers: Record<string, string | null>
  lessons: LessonPointer[]
  timeUsedSeconds: number
}): ExamDetail {
  const topicRows = new Map<
    string,
    { moduleId: ModuleId; topic: string; correct: number; incorrect: number; blank: number }
  >()
  const difficultyRows = new Map<
    string,
    { difficulty: Difficulty; correct: number; incorrect: number; blank: number }
  >()
  let correct = 0
  let incorrect = 0
  let blank = 0

  for (const question of input.questions) {
    const choiceId = input.answers[question.id] ?? null
    const topicKey = `${question.moduleId}:${question.topic}`
    const topic = topicRows.get(topicKey) ?? {
      moduleId: question.moduleId,
      topic: question.topic,
      correct: 0,
      incorrect: 0,
      blank: 0,
    }
    const difficulty = difficultyRows.get(question.difficulty) ?? {
      difficulty: question.difficulty,
      correct: 0,
      incorrect: 0,
      blank: 0,
    }
    if (!choiceId) {
      blank += 1
      topic.blank += 1
      difficulty.blank += 1
    } else if (choiceId === question.correctChoiceId) {
      correct += 1
      topic.correct += 1
      difficulty.correct += 1
    } else {
      incorrect += 1
      topic.incorrect += 1
      difficulty.incorrect += 1
    }
    topicRows.set(topicKey, topic)
    difficultyRows.set(question.difficulty, difficulty)
  }

  const total = input.questions.length
  const byTopic = [...topicRows.values()]
  let weakest = byTopic[0] ?? null
  for (const row of byTopic) {
    if (!weakest) {
      weakest = row
      continue
    }
    const rowAccuracy = (row.correct) / Math.max(1, row.correct + row.incorrect + row.blank)
    const weakAccuracy =
      weakest.correct / Math.max(1, weakest.correct + weakest.incorrect + weakest.blank)
    if (rowAccuracy < weakAccuracy) weakest = row
  }

  const lesson = weakest
    ? input.lessons.find(
        (item) => item.moduleId === weakest.moduleId && item.topic === weakest.topic,
      ) ?? input.lessons.find((item) => item.moduleId === weakest.moduleId) ?? null
    : null

  const timeUsedSeconds = Math.max(0, Math.round(input.timeUsedSeconds))

  return {
    id: input.id,
    at: input.at,
    kind: input.kind,
    moduleId: input.moduleId,
    score: correct,
    total,
    correct,
    incorrect,
    blank,
    accuracy: total === 0 ? 0 : Math.round((correct / total) * 100),
    timeUsedSeconds,
    averageSeconds: total === 0 ? 0 : Math.round(timeUsedSeconds / total),
    byTopic,
    byDifficulty: [...difficultyRows.values()],
    recommendation: lesson
      ? {
          moduleId: lesson.moduleId,
          lessonId: lesson.id,
          title: lesson.title,
          topic: lesson.topic,
        }
      : null,
  }
}
