"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { getQuestion } from "@/content/registry"
import { buttonVariants } from "@/components/ui/button"
import { loadLastExamReview } from "@/lib/exam-sitting"
import type { ExamReviewPayload } from "@/lib/exam-sitting"
import { cn } from "@/lib/utils"

export function ExamResults() {
  const [review, setReview] = useState<ExamReviewPayload | null>(null)

  useEffect(() => {
    setReview(loadLastExamReview())
  }, [])

  if (!review) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-4">
        <p className="text-sm text-graphite">No recent exam result to review.</p>
        <Link href="/exam" className={cn(buttonVariants(), "w-fit")}>
          Back to exam desk
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium text-ink">Exam results</h1>
        <p className="text-sm text-graphite">
          Score: {review.score} of {review.total}
        </p>
      </header>

      <ol className="flex flex-col gap-6">
        {review.items.map((item, index) => {
          const question = getQuestion(item.questionId)
          if (!question) return null
          const chosen = question.choices.find((c) => c.id === item.choiceId)
          const correct = question.choices.find(
            (c) => c.id === item.correctChoiceId,
          )
          const ok = item.choiceId === item.correctChoiceId
          return (
            <li key={item.questionId} className="flex flex-col gap-2 border-b border-line pb-4">
              <p className="text-xs text-graphite">Item {index + 1}</p>
              <p className="text-sm leading-6 text-ink">{question.prompt}</p>
              <p className="text-sm text-graphite">
                Your answer: {chosen?.text ?? "No answer"}
                {!ok ? " — not correct" : ""}
              </p>
              <p className="text-sm text-ink">Correct: {correct?.text ?? "—"}</p>
              <p className="text-sm leading-6 text-graphite">
                {question.explanation}
              </p>
            </li>
          )
        })}
      </ol>

      <Link href="/exam" className={cn(buttonVariants(), "w-fit")}>
        Back to exam desk
      </Link>
    </div>
  )
}