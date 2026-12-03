"use client"

import { useEffect, useMemo, useState } from "react"
import { ShapeStage } from "@/components/reasoning/ShapeStage"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useStudyDesk } from "@/lib/use-study-desk"
import { varyQuestion } from "@/lib/vary-question"
import type { Module, Question } from "@/lib/types"

function passageFor(module: Module, question: Question | undefined) {
  if (!question?.passageId) return null
  return module.passages.find((item) => item.id === question.passageId) ?? null
}

function questionsForModule(module: Module, topicFilter?: string | null) {
  if (!topicFilter) return module.questions
  const filtered = module.questions.filter((item) => item.topic === topicFilter)
  return filtered.length > 0 ? filtered : module.questions
}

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

export function PracticeDesk({
  module,
  topicFilter,
}: {
  module: Module
  topicFilter?: string | null
}) {
  const topicKey = `${module.id}:${topicFilter ?? ""}`
  const [pack, setPack] = useState(() => ({
    key: topicKey,
    questions: shuffleQuestions(questionsForModule(module, topicFilter)),
  }))
  if (pack.key !== topicKey) {
    setPack({
      key: topicKey,
      questions: shuffleQuestions(questionsForModule(module, topicFilter)),
    })
  }
  const questions = pack.questions
  const { desk, reload, store } = useStudyDesk()
  const [index, setIndex] = useState(0)
  const [choiceId, setChoiceId] = useState<string | null>(null)
  const question = questions[index]

  useEffect(() => {
    setIndex(0)
    setChoiceId(null)
    const hash = window.location.hash.replace("#", "")
    if (!hash) return
    const next = questions.findIndex((item) => item.id === hash)
    if (next >= 0) setIndex(next)
  }, [questions])

  function select(id: string) {
    if (!question || choiceId) return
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
  }

  if (!question) {
    return <p className="text-sm text-graphite">This module has no practice items yet.</p>
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-graphite">{module.title}</p>
        <h1 className="w-fit border-b-2 border-brass pb-1 text-2xl font-medium text-ink">
          Practice
        </h1>
        <p className="text-sm leading-6 text-graphite">
          Personal practice items, not official examination questions. The
          order is shuffled each time you open this set. Number and letter
          sequences also get fresh values. The rule stays the same.
          {topicFilter ? (
            <>
              {" "}
              Filter: <span className="text-ink">{topicFilter}</span>
            </>
          ) : null}
        </p>
      </header>
      <Tabs defaultValue="learn">
        <TabsList variant="line">
          <TabsTrigger value="learn">Learning</TabsTrigger>
          <TabsTrigger value="practice">Practice</TabsTrigger>
        </TabsList>
        <TabsContent value="learn" className="flex flex-col gap-6 pt-4">
          <LearnPane
            module={module}
            question={question}
            index={index}
            total={questions.length}
            choiceId={choiceId}
            bookmarked={desk?.bookmarks.includes(question.id) ?? false}
            onSelect={select}
            onRetry={() => setChoiceId(null)}
            onBookmark={() => {
              store.toggleBookmark(question.id)
              reload()
            }}
            onNext={
              index < questions.length - 1
                ? () => {
                    setIndex((value) => value + 1)
                    setChoiceId(null)
                  }
                : null
            }
          />
        </TabsContent>
        <TabsContent value="practice" className="pt-4">
          <PracticePane key={topicKey} module={module} questions={questions} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function LearnPane({
  module,
  question,
  index,
  total,
  choiceId,
  bookmarked,
  onSelect,
  onRetry,
  onBookmark,
  onNext,
}: {
  module: Module
  question: Question
  index: number
  total: number
  choiceId: string | null
  bookmarked: boolean
  onSelect: (id: string) => void
  onRetry: () => void
  onBookmark: () => void
  onNext: (() => void) | null
}) {
  const passage = passageFor(module, question)
  return (
    <>
      <div className="flex items-center gap-2">
        <Badge variant="outline">{question.difficulty}</Badge>
        <span className="text-xs text-graphite">
          {index + 1} of {total}
        </span>
      </div>
      {passage && (
        <blockquote className="border-l-2 border-brass pl-4">
          <p className="font-serif text-base leading-7">{passage.body}</p>
        </blockquote>
      )}
      {question.visual ? <ShapeStage visual={question.visual} /> : null}
      <p className="font-serif text-base leading-7">{question.prompt}</p>
      <ul className="flex flex-col gap-2">
        {question.choices.map((choice) => {
          const selected = choiceId === choice.id
          const correct = choice.id === question.correctChoiceId
          const show = choiceId !== null
          return (
            <li key={choice.id}>
              <Button
                type="button"
                variant={show && correct ? "default" : "outline"}
                className="h-auto w-full justify-start px-4 py-2 text-left whitespace-normal"
                disabled={choiceId !== null}
                onClick={() => onSelect(choice.id)}
              >
                {choice.text}
                {show && selected && !correct ? " — not this one" : ""}
                {show && correct ? " — correct" : ""}
              </Button>
            </li>
          )
        })}
      </ul>
      {choiceId && <p className="text-sm leading-6">{question.explanation}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <Dialog>
          <DialogTrigger render={<Button variant="ghost" type="button" />}>
            Hint
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Hint</DialogTitle>
              <DialogDescription>{question.hint}</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        <Button type="button" variant="ghost" onClick={onBookmark}>
          {bookmarked ? "Bookmarked" : "Bookmark"}
        </Button>
        {choiceId && (
          <Button type="button" onClick={onRetry}>
            Retry
          </Button>
        )}
        {onNext && (
          <Button type="button" variant="ghost" onClick={onNext}>
            Next item
          </Button>
        )}
      </div>
    </>
  )
}

function PracticePane({
  module,
  questions,
}: {
  module: Module
  questions: Question[]
}) {
  const { reload, store } = useStudyDesk()
  const [useTimer, setUseTimer] = useState(false)
  const [minutes, setMinutes] = useState(10)
  const [started, setStarted] = useState(false)
  const [endsAt, setEndsAt] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!started || !useTimer || !endsAt || submitted) return
    const id = window.setInterval(() => {
      const next = Date.now()
      setNow(next)
      if (next >= endsAt) {
        window.clearInterval(id)
        setSubmitted(true)
      }
    }, 250)
    return () => window.clearInterval(id)
  }, [started, useTimer, endsAt, submitted])

  useEffect(() => {
    if (!submitted) return
    const recorded = sessionStorage.getItem(`exam-practice:practice-recorded:${module.id}`)
    if (recorded === "1") return
    sessionStorage.setItem(`exam-practice:practice-recorded:${module.id}`, "1")
    for (const question of questions) {
      const choiceId = answers[question.id]
      if (!choiceId) continue
      const correct = choiceId === question.correctChoiceId
      store.recordAttempt({
        id: crypto.randomUUID(),
        questionId: question.id,
        moduleId: question.moduleId,
        choiceId,
        correct,
        at: new Date().toISOString(),
        mode: "practice",
      })
      if (correct) store.clearMistake(question.id)
      else store.recordMistake(question.id)
    }
    store.touchStreak()
    reload()
  }, [submitted, answers, questions, module.id, store, reload])

  const remaining = useMemo(() => {
    if (!endsAt) return ""
    const ms = Math.max(0, endsAt - now)
    const total = Math.ceil(ms / 1000)
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`
  }, [endsAt, now])

  if (questions.length === 0) {
    return <p className="text-sm text-graphite">This module has no practice items yet.</p>
  }

  if (!started) {
    return (
      <form
        className="flex flex-col items-start gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          sessionStorage.removeItem(`exam-practice:practice-recorded:${module.id}`)
          setAnswers({})
          setSubmitted(false)
          setStarted(true)
          setEndsAt(useTimer ? Date.now() + minutes * 60 * 1000 : null)
        }}
      >
        <p className="text-sm leading-6 text-graphite">
          Answer the set, then submit. Feedback waits until then. A timer is optional.
        </p>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={useTimer}
            onChange={(event) => setUseTimer(event.target.checked)}
          />
          Use a timer
        </label>
        {useTimer && (
          <label className="flex flex-col gap-1 text-xs text-graphite">
            Minutes
            <input
              type="number"
              min={1}
              value={minutes}
              onChange={(event) => setMinutes(Number(event.target.value) || 1)}
              className="w-24 rounded-lg border border-line bg-paper px-2 py-1 text-sm text-ink"
            />
          </label>
        )}
        <Button type="submit">Start practice</Button>
      </form>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {useTimer && endsAt && (
        <p className="text-sm tabular-nums text-ink">Time left {remaining}</p>
      )}
      {questions.map((question, index) => {
        const passage = passageFor(module, question)
        const chosen = answers[question.id] ?? null
        return (
          <section key={question.id} id={question.id} className="flex flex-col gap-3">
            <p className="text-xs text-graphite">
              {index + 1}. {question.topic}
            </p>
            {passage && (
              <blockquote className="border-l-2 border-brass pl-4">
                <p className="font-serif text-base leading-7">{passage.body}</p>
              </blockquote>
            )}
            {question.visual ? <ShapeStage visual={question.visual} /> : null}
            <p className="font-serif text-base leading-7">{question.prompt}</p>
            <ul className="flex flex-col gap-2">
              {question.choices.map((choice) => {
                const selected = chosen === choice.id
                const show = submitted
                const correct = choice.id === question.correctChoiceId
                return (
                  <li key={choice.id}>
                    <Button
                      type="button"
                      variant={show && correct ? "default" : selected ? "secondary" : "outline"}
                      className="h-auto w-full justify-start px-4 py-2 text-left whitespace-normal"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((current) => ({ ...current, [question.id]: choice.id }))
                      }
                    >
                      {choice.text}
                    </Button>
                  </li>
                )
              })}
            </ul>
            {submitted && <p className="text-sm leading-6">{question.explanation}</p>}
          </section>
        )
      })}
      {!submitted ? (
        <Button type="button" onClick={() => setSubmitted(true)}>
          Submit practice
        </Button>
      ) : (
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            sessionStorage.removeItem(`exam-practice:practice-recorded:${module.id}`)
            setStarted(false)
            setSubmitted(false)
            setAnswers({})
          }}
        >
          Practice again
        </Button>
      )}
    </div>
  )
}
