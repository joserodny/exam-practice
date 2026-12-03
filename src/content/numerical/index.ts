import type { Module } from "@/lib/types"
import { numericalLessons } from "./lessons"
import { numericalQuestions } from "./questions"

export const numerical: Module = {
  id: "numerical",
  title: "Numerical Ability",
  blurb:
    "Personal practice for CSC-style arithmetic, word problems, and number series. Not an official Civil Service Examination and not an official answer key.",
  topics: numericalLessons.map((lesson) => lesson.topic),
  lessons: numericalLessons,
  questions: numericalQuestions,
  passages: [],
}