import type { Module } from "@/lib/types"
import { managementLessons, managementQuestions } from "./bank"

export const management: Module = {
  id: "management",
  title: "Management and supervision",
  blurb:
    "Personal practice for public-sector supervision. Not an official examination and not an official answer key.",
  topics: managementLessons.map((lesson) => lesson.topic),
  lessons: managementLessons,
  questions: managementQuestions,
  passages: [],
}
