"use client"

import { useEffect, useMemo, useState } from "react"
import { ShapeStage } from "@/components/reasoning/ShapeStage"
import { Badge } from "@astryxdesign/core/Badge"
import { Button } from "@astryxdesign/core/Button"
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog"
import { Blockquote } from "@astryxdesign/core/Blockquote"
import { Tab, TabList } from "@astryxdesign/core/TabList"
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput"
import { NumberInput } from "@astryxdesign/core/NumberInput"
import { Heading } from "@astryxdesign/core/Heading"
import { Text } from "@astryxdesign/core/Text"
import { HStack } from "@astryxdesign/core/HStack"
import { VStack } from "@astryxdesign/core/VStack"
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

function choiceVariant(
  show: boolean,
  correct: boolean,
  selected: boolean,
): "primary" | "secondary" | "ghost" {
  if (show && correct) return "primary"
  if (selected) return "secondary"
  return "secondary"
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
  const baseQuestions = questionsForModule(module, topicFilter)
  const [pack, setPack] = useState(() => ({
    key: topicKey,
    questions: baseQuestions,
  }))

  useEffect(() => {
    setPack({
      key: topicKey,
      questions: shuffleQuestions(questionsForModule(module, topicFilter)),
    })
  }, [topicKey, module, topicFilter])

  const questions = pack.key === topicKey ? pack.questions : baseQuestions
  const { desk, reload, store } = useStudyDesk()
  const [index, setIndex] = useState(0)
  const [choiceId, setChoiceId] = useState<string | null>(null)
  const [tab, setTab] = useState("learn")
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
    return (
      <Text as="p" type="supporting" color="secondary">
        This module has no practice items yet.
      </Text>
    )
  }

  return (
    <VStack gap={6} align="stretch" className="mx-auto max-w-2xl">
      <header>
        <VStack gap={2} align="stretch">
          <Text type="supporting" color="secondary" display="block">
            {module.title}
          </Text>
          <Heading level={1} className="w-fit border-b-2 border-accent pb-1">
            Practice
          </Heading>
          <Text as="p" type="supporting" color="secondary" display="block">
            Personal practice items, not official examination questions. The
            order is shuffled each time you open this set. Number and letter
            sequences also get fresh values. The rule stays the same.
            {topicFilter ? (
              <>
                {" "}
                Filter: <Text as="span" color="primary">{topicFilter}</Text>
              </>
            ) : null}
          </Text>
        </VStack>
      </header>
      <TabList value={tab} onChange={setTab} hasDivider>
        <Tab value="learn" label="Learning" />
        <Tab value="practice" label="Practice" />
      </TabList>
      {tab === "learn" && (
        <div className="flex flex-col gap-6 pt-4">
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
        </div>
      )}
      {tab === "practice" && (
        <div className="pt-4">
          <PracticePane key={topicKey} module={module} questions={questions} />
        </div>
      )}
    </VStack>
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
  const [hintOpen, setHintOpen] = useState(false)
  return (
    <>
      <HStack gap={2} align="center">
        <Badge label={question.difficulty} variant="neutral" />
        <Text type="supporting" color="secondary">
          {index + 1} of {total}
        </Text>
      </HStack>
      {passage && (
        <Blockquote>
          <Text as="p" type="large" display="block">
            {passage.body}
          </Text>
        </Blockquote>
      )}
      {question.visual ? <ShapeStage visual={question.visual} /> : null}
      <Text as="p" type="large" display="block">
        {question.prompt}
      </Text>
      <ul className="flex flex-col gap-2">
        {question.choices.map((choice) => {
          const selected = choiceId === choice.id
          const correct = choice.id === question.correctChoiceId
          const show = choiceId !== null
          const label =
            choice.text +
            (show && selected && !correct ? " — not this one" : "") +
            (show && correct ? " — correct" : "")
          return (
            <li key={choice.id}>
              <Button
                label={label}
                type="button"
                variant={choiceVariant(show, correct, selected)}
                width="100%"
                isDisabled={choiceId !== null}
                onClick={() => onSelect(choice.id)}
              />
            </li>
          )
        })}
      </ul>
      {choiceId && (
        <Text as="p" display="block">
          {question.explanation}
        </Text>
      )}
      <HStack gap={2} align="center" className="flex-wrap">
        <Button label="Hint" variant="ghost" onClick={() => setHintOpen(true)} />
        <Button
          label={bookmarked ? "Bookmarked" : "Bookmark"}
          variant="ghost"
          onClick={onBookmark}
        />
        {choiceId && <Button label="Retry" variant="primary" onClick={onRetry} />}
        {onNext && (
          <Button label="Next item" variant="ghost" onClick={onNext} />
        )}
      </HStack>
      <Dialog isOpen={hintOpen} onOpenChange={setHintOpen}>
        <DialogHeader
          title="Hint"
          subtitle={question.hint}
          onOpenChange={setHintOpen}
        />
      </Dialog>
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
    return (
      <Text as="p" type="supporting" color="secondary">
        This module has no practice items yet.
      </Text>
    )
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
        <Text as="p" type="supporting" color="secondary" display="block">
          Answer the set, then submit. Feedback waits until then. A timer is optional.
        </Text>
        <CheckboxInput
          label="Use a timer"
          value={useTimer}
          onChange={(checked) => setUseTimer(checked)}
        />
        {useTimer && (
          <NumberInput
            label="Minutes"
            value={minutes}
            onChange={setMinutes}
            min={1}
            width={96}
          />
        )}
        <Button label="Start practice" type="submit" variant="primary" />
      </form>
    )
  }

  return (
    <VStack gap={6} align="stretch">
      {useTimer && endsAt && (
        <Text as="p" display="block" hasTabularNumbers>
          Time left {remaining}
        </Text>
      )}
      {questions.map((question, qIndex) => {
        const passage = passageFor(module, question)
        const chosen = answers[question.id] ?? null
        return (
          <section key={question.id} id={question.id}>
            <VStack gap={3} align="stretch">
              <Text type="supporting" color="secondary">
                {qIndex + 1}. {question.topic}
              </Text>
              {passage && (
                <Blockquote>
                  <Text as="p" type="large" display="block">
                    {passage.body}
                  </Text>
                </Blockquote>
              )}
              {question.visual ? <ShapeStage visual={question.visual} /> : null}
              <Text as="p" type="large" display="block">
                {question.prompt}
              </Text>
              <ul className="flex flex-col gap-2">
                {question.choices.map((choice) => {
                  const selected = chosen === choice.id
                  const show = submitted
                  const correct = choice.id === question.correctChoiceId
                  return (
                    <li key={choice.id}>
                      <Button
                        label={choice.text}
                        type="button"
                        variant={choiceVariant(show, correct, selected)}
                        width="100%"
                        isDisabled={submitted}
                        onClick={() =>
                          setAnswers((current) => ({
                            ...current,
                            [question.id]: choice.id,
                          }))
                        }
                      />
                    </li>
                  )
                })}
              </ul>
              {submitted && (
                <Text as="p" display="block">
                  {question.explanation}
                </Text>
              )}
            </VStack>
          </section>
        )
      })}
      {!submitted ? (
        <Button
          label="Submit practice"
          type="button"
          variant="primary"
          onClick={() => setSubmitted(true)}
        />
      ) : (
        <Button
          label="Practice again"
          type="button"
          variant="ghost"
          onClick={() => {
            sessionStorage.removeItem(`exam-practice:practice-recorded:${module.id}`)
            setStarted(false)
            setSubmitted(false)
            setAnswers({})
          }}
        />
      )}
    </VStack>
  )
}