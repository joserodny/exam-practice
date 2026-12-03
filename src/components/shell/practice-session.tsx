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
import type { Module, Passage, Question } from "@/lib/types"

export function PracticeSession({
  module,
  passages,
}: {
  module: Module
  passages: Passage[]
}) {
  const questions = module.questions
  const { desk, reload, store } = useStudyDesk()
  const [index, setIndex] = useState(0)
  const [choiceId, setChoiceId] = useState<string | null>(null)
  const question = questions[index]
  const passage = useMemo(
    () => passages.find((item) => item.id === question?.passageId) ?? null,
    [passages, question],
  )

  useEffect(() => {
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

  function retry() {
    setChoiceId(null)
  }

  if (!question) {
    return (
      <p className="text-sm text-graphite">
        This module has no practice items yet.
      </p>
    )
  }

  const bookmarked = desk?.bookmarks.includes(question.id) ?? false

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-graphite">{module.title}</p>
        <h1 className="text-2xl font-medium text-ink">Learning mode</h1>
        <p className="text-sm text-graphite">
          No timer. Feedback is immediate. These are practice items, not official
          examination questions.
        </p>
      </header>
      <Tabs defaultValue="learn">
        <TabsList variant="line">
          <TabsTrigger value="learn">Learning</TabsTrigger>
          <TabsTrigger value="timed">Timed</TabsTrigger>
        </TabsList>
        <TabsContent value="learn" className="flex flex-col gap-6 pt-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline">{question.difficulty}</Badge>
            <span className="text-xs text-graphite">
              {index + 1} of {questions.length}
            </span>
          </div>
          {passage && (
            <blockquote className="border-l-2 border-brass pl-4">
              <p className="font-serif text-base leading-7">{passage.body}</p>
            </blockquote>
          )}
          {question.visual ? <ShapeStage visual={question.visual} /> : null}
          <p className="text-sm leading-6">{question.prompt}</p>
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
                    className="h-auto w-full justify-start px-4 py-2 text-left"
                    disabled={choiceId !== null}
                    onClick={() => select(choice.id)}
                  >
                    {choice.text}
                    {show && selected && !correct ? " — not this one" : ""}
                    {show && correct ? " — correct" : ""}
                  </Button>
                </li>
              )
            })}
          </ul>
          {choiceId && (
            <p className="text-sm leading-6">{question.explanation}</p>
          )}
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
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                store.toggleBookmark(question.id)
                reload()
              }}
            >
              {bookmarked ? "Bookmarked" : "Bookmark"}
            </Button>
            {choiceId && (
              <Button type="button" onClick={retry}>
                Retry
              </Button>
            )}
            {index < questions.length - 1 && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIndex((value) => value + 1)
                  setChoiceId(null)
                }}
              >
                Next item
              </Button>
            )}
          </div>
        </TabsContent>
        <TabsContent value="timed" className="pt-4">
          <p className="text-sm leading-6 text-graphite">
            Timed practice is not on this desk yet. Stay in learning mode until
            the exam sitting is wired.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  )
}
