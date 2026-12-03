import type { Module, Question } from "@/lib/types"

export function assertModule(
  mod: Module,
  lessonCount: number,
  questionCount: number,
) {
  if (mod.lessons.length !== lessonCount) {
    throw new Error(`${mod.id} lessons ${mod.lessons.length}`)
  }
  if (mod.questions.length !== questionCount) {
    throw new Error(`${mod.id} questions ${mod.questions.length}`)
  }
  const ids = new Set<string>()
  for (const question of mod.questions) {
    if (ids.has(question.id)) throw new Error(`dup ${question.id}`)
    ids.add(question.id)
    if (!question.choices.some((choice) => choice.id === question.correctChoiceId)) {
      throw new Error(`key ${question.id}`)
    }
    const texts = question.choices.map((choice) => choice.text)
    if (new Set(texts).size !== texts.length) throw new Error(`choice ${question.id}`)
    if (question.explanation.length < 8 || question.hint.length < 8) {
      throw new Error(`copy ${question.id}`)
    }
  }
  const topics = new Set(mod.topics)
  for (const lesson of mod.lessons) {
    if (!topics.has(lesson.topic)) throw new Error(`topic ${lesson.id}`)
    if (lesson.practiceIds.length < 1) throw new Error(lesson.id)
    for (const id of lesson.practiceIds) {
      if (!ids.has(id)) throw new Error(`${lesson.id} missing ${id}`)
    }
  }
}

export function assertStudio(questions: Question[]) {
  const visuals = questions.filter((question) => question.visual?.mode === "three")
  const turned = visuals.some((question) =>
    question.visual?.shapes.some((shape) => shape.rotation.some((n) => n !== 0)),
  )
  const flipped = visuals.some((question) =>
    question.visual?.shapes.some((shape) => shape.reflection),
  )
  if (!turned || !flipped) throw new Error("studio missing rotation or reflection")
}
