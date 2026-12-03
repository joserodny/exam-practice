import type { Module } from "@/lib/types"
import { generalInfoLessons } from "./lessons"
import { generalInfoQuestions } from "./questions"

export const generalInfo: Module = {
  id: "general-info",
  title: "General Information",
  blurb:
    "Personal practice on the 1987 Constitution, RA 6713, human rights, and Philippine environmental law. Not an official Civil Service Examination.",
  topics: generalInfoLessons.map((lesson) => lesson.topic),
  lessons: generalInfoLessons,
  questions: generalInfoQuestions,
  passages: [],
}