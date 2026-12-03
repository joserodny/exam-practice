import type { Module } from "@/lib/types"
import { analyticalLessons } from "./lessons"
import { analyticalQuestions } from "./questions"

export const analytical: Module = {
  id: "analytical",
  title: "Analytical Ability",
  blurb:
    "Personal practice for CSC-style analogies, logic, symbolic reasoning, and tables. Not an official Civil Service Examination.",
  topics: analyticalLessons.map((lesson) => lesson.topic),
  lessons: analyticalLessons,
  questions: analyticalQuestions,
  passages: [],
}