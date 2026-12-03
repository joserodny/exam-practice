import type { Module } from "@/lib/types"
import { assertModule, assertStudio } from "./guard"
import { basicLessons } from "./lessons"
import { basicQuestions } from "./questions"

export const basicAbstract: Module = {
  id: "basic-abstract",
  title: "Basic abstract reasoning",
  blurb:
    "Series, figures, and short rules. These are personal practice items, not official examination questions.",
  topics: [
    "number sequences",
    "letter sequences",
    "arithmetic patterns",
    "geometric patterns",
    "odd-one-out",
    "shape recognition",
    "shape rotation",
    "shape reflection",
    "pattern identification",
    "basic logical relationships",
  ],
  lessons: basicLessons,
  questions: basicQuestions,
  passages: [],
}

assertModule(basicAbstract, 10, 50)
assertStudio(basicAbstract.questions)

export const basicAbstractLessonCount = basicAbstract.lessons.length
export const basicAbstractQuestionCount = basicAbstract.questions.length
