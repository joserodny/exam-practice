import assert from "node:assert/strict"
import { continueTarget, deriveProgress, nextStreak } from "./progress"
import type { Module } from "./types"

const streak = nextStreak(
  { count: 2, lastStudyDate: "2026-12-02" },
  "2026-12-03",
)
assert.equal(streak.count, 3)
assert.equal(streak.lastStudyDate, "2026-12-03")

const reset = nextStreak(
  { count: 4, lastStudyDate: "2026-12-01" },
  "2026-12-03",
)
assert.equal(reset.count, 1)

const held = nextStreak(
  { count: 4, lastStudyDate: "2026-12-03" },
  "2026-12-03",
)
assert.equal(held.count, 4)

const modules: Module[] = [
  {
    id: "reading",
    title: "Reading",
    blurb: "",
    topics: ["Main idea", "Detail"],
    lessons: [
      {
        id: "read-1",
        moduleId: "reading",
        topic: "Main idea",
        title: "Main idea",
        objectives: [],
        explanation: "",
        rules: [],
        examples: [],
        mistakes: [],
        practiceIds: [],
        order: 1,
      },
    ],
    questions: [],
    passages: [],
  },
  {
    id: "grammar",
    title: "Grammar",
    blurb: "",
    topics: ["Agreement"],
    lessons: [
      {
        id: "gram-1",
        moduleId: "grammar",
        topic: "Agreement",
        title: "Agreement",
        objectives: [],
        explanation: "",
        rules: [],
        examples: [],
        mistakes: [],
        practiceIds: [],
        order: 1,
      },
    ],
    questions: [],
    passages: [],
  },
]

const snapshot = deriveProgress({
  modules,
  completedLessonIds: ["read-1", "missing"],
  attempts: [
    {
      id: "a1",
      questionId: "q1",
      moduleId: "reading",
      choiceId: "a",
      correct: true,
      at: "2026-12-03T00:00:00.000Z",
      mode: "learn",
    },
    {
      id: "a2",
      questionId: "q2",
      moduleId: "grammar",
      choiceId: "b",
      correct: false,
      at: "2026-12-03T00:01:00.000Z",
      mode: "learn",
    },
  ],
  examResults: [],
  streak: { count: 2, lastStudyDate: "2026-12-03" },
})

assert.equal(snapshot.lessonsDone, 1)
assert.equal(snapshot.lessonsTotal, 2)
assert.equal(snapshot.topicsLeft, 1)
assert.equal(snapshot.questionsAnswered, 2)
assert.equal(snapshot.accuracy, 50)
assert.equal(snapshot.strongestSubject, "reading")
assert.equal(snapshot.weakestSubject, "grammar")
assert.equal(snapshot.recommendedLesson?.lessonId, "gram-1")
assert.deepEqual(
  continueTarget(modules, ["read-1"], {
    moduleId: "reading",
    lessonId: "read-1",
  }),
  { moduleId: "grammar", lessonId: "gram-1" },
)
assert.deepEqual(
  continueTarget(modules, [], {
    moduleId: "grammar",
    lessonId: "gram-1",
  }),
  { moduleId: "grammar", lessonId: "gram-1" },
)
