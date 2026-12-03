import type { Module } from "@/lib/types"
import { assertModule, assertStudio } from "../basic-abstract/guard"
import { advancedLessons } from "./lessons"
import { advancedQuestions } from "./questions"

export const advancedAbstract: Module = {
  id: "advanced-abstract",
  title: "Advanced abstract reasoning",
  blurb:
    "Harder series and drawn solids. These are personal practice items, not official examination questions.",
  topics: [
    "complex number sequences",
    "multiple-rule sequences",
    "advanced letter patterns",
    "visual matrices",
    "non-verbal reasoning",
    "shape transformations",
    "rotational patterns",
    "symmetry",
    "spatial reasoning",
    "logical pattern completion",
    "complex deductive reasoning",
  ],
  lessons: advancedLessons,
  questions: advancedQuestions,
  passages: [],
}

assertModule(advancedAbstract, 11, 20)
assertStudio(advancedAbstract.questions)

export const advancedAbstractLessonCount = advancedAbstract.lessons.length
export const advancedAbstractQuestionCount = advancedAbstract.questions.length
