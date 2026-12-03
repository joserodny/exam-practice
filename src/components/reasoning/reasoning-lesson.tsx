"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ShapeStage } from "@/components/reasoning/ShapeStage"
import { Button, buttonVariants } from "@/components/ui/button"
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
    <div className="flex flex-col gap-4">
      {question.visual ? <ShapeStage visual={question.visual} /> : null}
      <p className="text-sm leading-6">{question.prompt}</p>
      {showHint ? (
        <p className="text-sm leading-6 text-graphite">Hint: {question.hint}</p>
      ) : null}
      {hintMode === "closed" && !answered ? (
        <details className="text-sm leading-6 text-graphite">
          <summary>Hint</summary>
          <p className="pt-2">{question.hint}</p>
        </details>
      ) : null}
      <ul className="flex flex-col gap-2">
        {question.choices.map((choice) => {
          const correct = choice.id === question.correctChoiceId
          const selected = choice.id === choiceId
          return (
            <li key={choice.id}>
              <Button
                type="button"
                variant={answered && correct ? "default" : "outline"}
                className="h-auto w-full justify-start px-4 py-2 text-left whitespace-normal"
                disabled={answered}
                onClick={() => select(choice.id)}
              >
                {choice.text}
                {answered && selected && !correct ? " — not this one" : ""}
                {answered && correct ? " — correct" : ""}
              </Button>
            </li>
          )
        })}
      </ul>
      {answered ? (
        <p className="text-sm leading-6">{question.explanation}</p>
      ) : null}
    </div>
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
    ordered: shuffleQuestions(linked),
  }))
  if (pack.id !== lesson.id) {
    setPack({ id: lesson.id, ordered: shuffleQuestions(linked) })
  }
  const ordered = pack.ordered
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
    <article className="mx-auto flex max-w-2xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-graphite">{moduleTitle}</p>
        <h1 className="w-fit border-b-2 border-brass pb-1 font-serif text-2xl leading-8 text-ink">
          {lesson.title}
        </h1>
        <p className="text-sm text-graphite">{lesson.topic}</p>
        <p className="text-sm leading-6">
          These are personal practice items, not official examination questions.
          Learning mode has no timer.
        </p>
      </header>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Objectives</h2>
        <ul className="flex list-disc flex-col gap-2 pl-4 text-sm leading-6">
          {lesson.objectives.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Explanation</h2>
        <p className="text-sm leading-6">{lesson.explanation}</p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Rules</h2>
        <ul className="flex list-disc flex-col gap-2 pl-4 text-sm leading-6">
          {lesson.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium">Example</h2>
        {lesson.examples.map((example) => (
          <div key={example.prompt} className="flex flex-col gap-2">
            <p className="text-sm leading-6">{example.prompt}</p>
            <ol className="flex list-decimal flex-col gap-2 pl-4 text-sm leading-6 text-graphite">
              {example.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="text-sm">Answer: {example.answer}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">Common mistakes</h2>
        <ul className="flex list-disc flex-col gap-2 pl-4 text-sm leading-6">
          {lesson.mistakes.map((mistake) => (
            <li key={mistake}>{mistake}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium">Guided practice</h2>
        <p className="text-sm leading-6 text-graphite">
          The hint stays open. Use it, then pick an answer.
        </p>
        {guided ? (
          <PracticeItem question={guided} hintMode="open" />
        ) : (
          <p className="text-sm text-graphite">No practice item is linked yet.</p>
        )}
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-sm font-medium">Independent practice</h2>
        {independent.length > 0 ? (
          independent.map((question) => (
            <PracticeItem
              key={question.id}
              question={question}
              hintMode="closed"
            />
          ))
        ) : (
          <p className="text-sm leading-6 text-graphite">
            This short lesson keeps the next item for the check below. A longer
            set is on the practice page.
          </p>
        )}
        <Link
          href={`/practice/${lesson.moduleId}`}
          className="text-sm text-graphite"
        >
          Open the full practice set
        </Link>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium">Short assessment</h2>
        <p className="text-sm leading-6 text-graphite">
          One item. The hint waits until you answer.
        </p>
        {assessment ? (
          <PracticeItem
            question={assessment}
            hintMode="after"
            onScored={setScore}
          />
        ) : guided ? (
          <p className="text-sm leading-6">
            The guided item is the check for this lesson. Missed items go to
            the mistake notebook.
          </p>
        ) : null}
        {score !== null ? (
          <p className="text-sm leading-6">
            Score: {score ? "1" : "0"} of 1.
          </p>
        ) : null}
      </section>

      <div className="flex flex-col items-start gap-4">
        <Link href="/review" className={buttonVariants({ variant: "outline" })}>
          Review mistakes
        </Link>
        {done ? (
          <p className="text-sm text-graphite">Marked complete on this desk.</p>
        ) : (
          <Button type="button" onClick={markComplete}>
            Mark lesson complete
          </Button>
        )}
      </div>
    </article>
  )
}
