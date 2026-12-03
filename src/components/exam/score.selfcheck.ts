import assert from "node:assert/strict"
import { managementQuestions, managementLessons } from "../../content/management/bank"
import { summarizeExam } from "./score"

assert.equal(managementLessons.length, 16)
assert.equal(managementQuestions.length, 30)

for (const question of managementQuestions) {
  assert.equal(question.choices.length, 4)
  assert.equal(question.kind, "scenario")
  const correct = question.correctChoiceId.toUpperCase()
  assert.match(question.explanation, new RegExp(`The stronger response is ${correct}\\.`))
  for (const letter of ["A", "B", "C", "D"]) {
    if (letter === correct) continue
    assert.ok(
      question.explanation.includes(`${letter} is weaker.`),
      `${question.id} missing ${letter}`,
    )
  }
  assert.match(question.explanation, /Personal practice only/)
}

const [first, second] = managementQuestions
const detail = summarizeExam({
  id: "check",
  at: "2026-12-03T00:00:00.000Z",
  kind: "module",
  moduleId: "management",
  questions: [first, second],
  answers: { [first.id]: first.correctChoiceId, [second.id]: null },
  lessons: managementLessons,
  timeUsedSeconds: 40,
})

assert.equal(detail.correct, 1)
assert.equal(detail.blank, 1)
assert.equal(detail.incorrect, 0)
assert.equal(detail.score, 1)
assert.equal(detail.averageSeconds, 20)
assert.ok(detail.recommendation)

console.log("exam score selfcheck ok")
