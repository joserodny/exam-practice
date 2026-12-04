"use client"

import { useEffect, useState } from "react"
import { ShapeStage } from "@/components/reasoning/ShapeStage"
import { Button } from "@astryxdesign/core/Button"
import { Heading } from "@astryxdesign/core/Heading"
import { Link } from "@astryxdesign/core/Link"
import { Text } from "@astryxdesign/core/Text"
import { VStack } from "@astryxdesign/core/VStack"
import { useStudyDesk } from "@/lib/use-study-desk"
import { varyQuestion } from "@/lib/vary-question"
import type { Lesson, Question } from "@/lib/types"

function shuffleQuestions(list: Question[]) {
  const next = list.map((question) => varyQuestion(question))
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const swap = next[i]
    next[i] = next[j]
    next[j] = swap
  }
  return next
}

function PracticeItem({
  question,
  hintMode,
  onScored,
}: {
  question: Question
  hintMode: "open" | "closed" | "after"
  onScored?: (correct: boolean) => void
}) {
  const { reload, store } = useStudyDesk()
  const [choiceId, setChoiceId] = useState<string | null>(null)
  const answered = choiceId !== null

  function select(id: string) {
    if (choiceId) return
    const correct = id === question.correctChoiceId
    setChoiceId(id)
    store.recordAttempt({
      id: crypto.randomUUID(),
      questionId: question.id,
      moduleId: question.moduleId,
      choiceId: id,
      correct,
      at: new Date().toISOString(),
      mode: "learn",
    })
    if (correct) store.clearMistake(question.id)
    else store.recordMistake(question.id)
    store.touchStreak()
    reload()
    onScored?.(correct)
  }

  const showHint = hintMode === "open" || (hintMode === "after" && answered)

  return (
    <VStack gap={4} align="stretch">
      {question.visual ? <ShapeStage visual={question.visual} /> : null}
      <Text as="p" display="block">
        {question.prompt}
      </Text>
      {showHint ? (
        <Text as="p" type="supporting" color="secondary" display="block">
          Hint: {question.hint}
        </Text>
      ) : null}
      {hintMode === "closed" && !answered ? (
        <details>
          <summary>
            <Text type="supporting" color="secondary">
              Hint
            </Text>
          </summary>
          <Text as="p" display="block" className="pt-2">
            {question.hint}
          </Text>
        </details>
      ) : null}
      <ul className="flex flex-col gap-2">
        {question.choices.map((choice) => {
          const correct = choice.id === question.correctChoiceId
          const selected = choice.id === choiceId
          const label =
            choice.text +
            (answered && selected && !correct ? " — not this one" : "") +
            (answered && correct ? " — correct" : "")
          return (
            <li key={choice.id}>
              <Button
                label={label}
                type="button"
                variant={answered && correct ? "primary" : "secondary"}
                width="100%"
                isDisabled={answered}
                onClick={() => select(choice.id)}
              />
            </li>
          )
        })}
      </ul>
      {answered ? (
        <Text as="p" display="block">
          {question.explanation}
        </Text>
      ) : null}
    </VStack>
  )
}

export function ReasoningLesson({
  lesson,
  moduleTitle,
  questions,
}: {
  lesson: Lesson
  moduleTitle: string
  questions: Question[]
}) {
  const { desk, reload, store } = useStudyDesk()
  const linked = lesson.practiceIds
    .map((id) => questions.find((item) => item.id === id))
    .filter((item): item is Question => item !== undefined)
  const [pack, setPack] = useState(() => ({
    id: lesson.id,
    ordered: linked,
  }))

  useEffect(() => {
    const nextLinked = lesson.practiceIds
      .map((id) => questions.find((item) => item.id === id))
      .filter((item): item is Question => item !== undefined)
    setPack({ id: lesson.id, ordered: shuffleQuestions(nextLinked) })
  }, [lesson.id, lesson.practiceIds, questions])

  const ordered = pack.id === lesson.id ? pack.ordered : linked
  const guided = ordered[0]
  const assessment =
    ordered.length > 1 ? ordered[ordered.length - 1] : undefined
  const independent =
    ordered.length > 2 ? ordered.slice(1, -1) : []
  const [score, setScore] = useState<boolean | null>(null)
  const done = desk?.completed.includes(lesson.id) ?? false

  useEffect(() => {
    store.setLastLesson({ moduleId: lesson.moduleId, lessonId: lesson.id })
  }, [lesson.id, lesson.moduleId, store])

  function markComplete() {
    store.markLessonComplete(lesson.id)
    store.touchStreak()
    reload()
  }

  return (
    <article className="mx-auto max-w-2xl">
      <VStack gap={8} align="stretch">
        <header>
          <VStack gap={2} align="stretch">
            <Text type="supporting" color="secondary" display="block">
              {moduleTitle}
            </Text>
            <Heading level={1} className="w-fit border-b-2 border-accent pb-1">
              {lesson.title}
            </Heading>
            <Text type="supporting" color="secondary" display="block">
              {lesson.topic}
            </Text>
            <Text as="p" display="block">
              These are personal practice items, not official examination questions.
              Learning mode has no timer.
            </Text>
          </VStack>
        </header>

        <section>
          <Heading level={2}>Objectives</Heading>
          <ul className="mt-2 flex list-disc flex-col gap-2 pl-4">
            {lesson.objectives.map((item) => (
              <li key={item}>
                <Text as="span">{item}</Text>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <Heading level={2}>Explanation</Heading>
          <Text as="p" display="block" className="mt-2">
            {lesson.explanation}
          </Text>
        </section>

        <section>
          <Heading level={2}>Rules</Heading>
          <ul className="mt-2 flex list-disc flex-col gap-2 pl-4">
            {lesson.rules.map((rule) => (
              <li key={rule}>
                <Text as="span">{rule}</Text>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <Heading level={2}>Example</Heading>
          <VStack gap={4} align="stretch" className="mt-2">
            {lesson.examples.map((example) => (
              <div key={example.prompt}>
                <Text as="p" display="block">
                  {example.prompt}
                </Text>
                <ol className="mt-2 flex list-decimal flex-col gap-2 pl-4">
                  {example.steps.map((step) => (
                    <li key={step}>
                      <Text as="span" color="secondary">
                        {step}
                      </Text>
                    </li>
                  ))}
                </ol>
                <Text as="p" display="block" className="mt-2">
                  Answer: {example.answer}
                </Text>
              </div>
            ))}
          </VStack>
        </section>

        <section>
          <Heading level={2}>Common mistakes</Heading>
          <ul className="mt-2 flex list-disc flex-col gap-2 pl-4">
            {lesson.mistakes.map((mistake) => (
              <li key={mistake}>
                <Text as="span">{mistake}</Text>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <Heading level={2}>Guided practice</Heading>
          <Text as="p" type="supporting" color="secondary" display="block" className="mt-2">
            The hint stays open. Use it, then pick an answer.
          </Text>
          <div className="mt-4">
            {guided ? (
              <PracticeItem question={guided} hintMode="open" />
            ) : (
              <Text as="p" type="supporting" color="secondary">
                No practice item is linked yet.
              </Text>
            )}
          </div>
        </section>

        <section>
          <Heading level={2}>Independent practice</Heading>
          <VStack gap={6} align="stretch" className="mt-4">
            {independent.length > 0 ? (
              independent.map((question) => (
                <PracticeItem
                  key={question.id}
                  question={question}
                  hintMode="closed"
                />
              ))
            ) : (
              <Text as="p" type="supporting" color="secondary" display="block">
                This short lesson keeps the next item for the check below. A longer
                set is on the practice page.
              </Text>
            )}
            <Link href={`/practice/${lesson.moduleId}`} color="secondary" type="supporting">
              Open the full practice set
            </Link>
          </VStack>
        </section>

        <section>
          <Heading level={2}>Short assessment</Heading>
          <Text as="p" type="supporting" color="secondary" display="block" className="mt-2">
            One item. The hint waits until you answer.
          </Text>
          <div className="mt-4">
            {assessment ? (
              <PracticeItem
                question={assessment}
                hintMode="after"
                onScored={setScore}
              />
            ) : guided ? (
              <Text as="p" display="block">
                The guided item is the check for this lesson. Missed items go to
                the mistake notebook.
              </Text>
            ) : null}
            {score !== null ? (
              <Text as="p" display="block" className="mt-2">
                Score: {score ? "1" : "0"} of 1.
              </Text>
            ) : null}
          </div>
        </section>

        <VStack gap={4} align="start">
          <Button label="Review mistakes" variant="secondary" href="/review" />
          {done ? (
            <Text type="supporting" color="secondary" display="block">
              Marked complete on this desk.
            </Text>
          ) : (
            <Button
              label="Mark lesson complete"
              variant="primary"
              onClick={markComplete}
            />
          )}
        </VStack>
      </VStack>
    </article>
  )
}