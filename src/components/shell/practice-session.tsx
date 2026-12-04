"use client"

import { useEffect, useMemo, useState } from "react"
import { ShapeStage } from "@/components/reasoning/ShapeStage"
import { Badge } from "@astryxdesign/core/Badge"
import { Button } from "@astryxdesign/core/Button"
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog"
import { Blockquote } from "@astryxdesign/core/Blockquote"
import { Tab, TabList } from "@astryxdesign/core/TabList"
import { Heading } from "@astryxdesign/core/Heading"
import { Text } from "@astryxdesign/core/Text"
import { HStack } from "@astryxdesign/core/HStack"
import { VStack } from "@astryxdesign/core/VStack"
import { useStudyDesk } from "@/lib/use-study-desk"
import type { Module, Passage } from "@/lib/types"

function choiceVariant(show: boolean, correct: boolean, selected: boolean) {
  if (show && correct) return "primary" as const
  if (show && selected && !correct) return "secondary" as const
  return "secondary" as const
}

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
  const [tab, setTab] = useState("learn")
  const [hintOpen, setHintOpen] = useState(false)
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
      <Text as="p" type="supporting" color="secondary">
        This module has no practice items yet.
      </Text>
    )
  }

  const bookmarked = desk?.bookmarks.includes(question.id) ?? false

  return (
    <VStack gap={6} align="stretch" className="mx-auto max-w-2xl">
      <header>
        <VStack gap={2} align="stretch">
          <Text type="supporting" color="secondary" display="block">
            {module.title}
          </Text>
          <Heading level={1}>Learning mode</Heading>
          <Text as="p" type="supporting" color="secondary" display="block">
            No timer. Feedback is immediate. These are practice items, not official
            examination questions.
          </Text>
        </VStack>
      </header>
      <TabList value={tab} onChange={setTab} hasDivider>
        <Tab value="learn" label="Learning" />
        <Tab value="timed" label="Timed" />
      </TabList>
      {tab === "learn" && (
        <VStack gap={6} align="stretch" className="pt-4">
          <HStack gap={2} align="center">
            <Badge label={question.difficulty} variant="neutral" />
            <Text type="supporting" color="secondary">
              {index + 1} of {questions.length}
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
          <Text as="p" display="block">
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
                    onClick={() => select(choice.id)}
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
              onClick={() => {
                store.toggleBookmark(question.id)
                reload()
              }}
            />
            {choiceId && <Button label="Retry" variant="primary" onClick={retry} />}
            {index < questions.length - 1 && (
              <Button
                label="Next item"
                variant="ghost"
                onClick={() => {
                  setIndex((value) => value + 1)
                  setChoiceId(null)
                }}
              />
            )}
          </HStack>
        </VStack>
      )}
      {tab === "timed" && (
        <Text as="p" type="supporting" color="secondary" display="block" className="pt-4">
          Timed practice is not on this desk yet. Stay in learning mode until the exam
          sitting is wired.
        </Text>
      )}
      <Dialog isOpen={hintOpen} onOpenChange={setHintOpen}>
        <DialogHeader
          title="Hint"
          subtitle={question.hint}
          onOpenChange={setHintOpen}
        />
      </Dialog>
    </VStack>
  )
}