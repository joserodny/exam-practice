"use client"

import { useEffect, useState } from "react"
import { getQuestion } from "@/content/registry"
import { Button } from "@astryxdesign/core/Button"
import { Heading } from "@astryxdesign/core/Heading"
import { Text } from "@astryxdesign/core/Text"
import { VStack } from "@astryxdesign/core/VStack"
import { loadLastExamReview } from "@/lib/exam-sitting"
import type { ExamReviewPayload } from "@/lib/exam-sitting"

export function ExamResults() {
  const [review, setReview] = useState<ExamReviewPayload | null>(null)

  useEffect(() => {
    setReview(loadLastExamReview())
  }, [])

  if (!review) {
    return (
      <VStack gap={4} align="start" className="mx-auto max-w-2xl">
        <Text as="p" type="supporting" color="secondary">
          No recent exam result to review.
        </Text>
        <Button label="Back to exam desk" variant="primary" href="/exam" />
      </VStack>
    )
  }

  return (
    <VStack gap={6} align="stretch" className="mx-auto max-w-2xl">
      <header>
        <VStack gap={2} align="stretch">
          <Heading level={1}>Exam results</Heading>
          <Text type="supporting" color="secondary" display="block">
            Score: {review.score} of {review.total}
          </Text>
        </VStack>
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
            <li key={item.questionId} className="flex flex-col gap-2 border-b border-border pb-4">
              <Text type="supporting" color="secondary">
                Item {index + 1}
              </Text>
              <Text as="p" display="block">
                {question.prompt}
              </Text>
              <Text type="supporting" color="secondary" display="block">
                Your answer: {chosen?.text ?? "No answer"}
                {!ok ? " — not correct" : ""}
              </Text>
              <Text as="p" display="block">
                Correct: {correct?.text ?? "—"}
              </Text>
              <Text as="p" type="supporting" color="secondary" display="block">
                {question.explanation}
              </Text>
            </li>
          )
        })}
      </ol>

      <div className="w-fit">
        <Button label="Back to exam desk" variant="primary" href="/exam" />
      </div>
    </VStack>
  )
}