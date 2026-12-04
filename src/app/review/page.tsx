"use client"

import { useMemo, useState } from "react"
import { getQuestion, isModuleId, listModules } from "@/content/registry"
import { Button } from "@astryxdesign/core/Button"
import { Heading } from "@astryxdesign/core/Heading"
import { Text } from "@astryxdesign/core/Text"
import { VStack } from "@astryxdesign/core/VStack"
import { HStack } from "@astryxdesign/core/HStack"
import { listMastered, setMastered } from "@/lib/storage"
import { useStudyDesk } from "@/lib/use-study-desk"
import type { ModuleId, Question } from "@/lib/types"

type View = "mistakes" | "mastered" | "bookmarks"

export default function ReviewPage() {
  const { desk, reload, store } = useStudyDesk()
  const modules = listModules()
  const [moduleId, setModuleId] = useState<ModuleId | "all">("all")
  const [topic, setTopic] = useState("all")
  const [view, setView] = useState<View>("mistakes")
  const [retryId, setRetryId] = useState<string | null>(null)
  const [choiceId, setChoiceId] = useState<string | null>(null)
  const [retryNote, setRetryNote] = useState<string | null>(null)
  const [masteredIds, setMasteredIds] = useState<string[]>([])

  const attempts = desk ? store.listAttempts() : []

  const topics = useMemo(() => {
    const pool = modules.filter((mod) => moduleId === "all" || mod.id === moduleId)
    return [...new Set(pool.flatMap((mod) => mod.topics))]
  }, [modules, moduleId])

  if (!desk) {
    return (
      <Text as="p" type="supporting" color="secondary">
        Opening your desk…
      </Text>
    )
  }

  const mastered = masteredIds.length > 0 ? masteredIds : listMastered()
  const sourceIds =
    view === "bookmarks" ? desk.bookmarks : view === "mastered" ? mastered : desk.mistakes

  const questions = sourceIds
    .map((id) => getQuestion(id))
    .filter((question): question is Question => question !== null)
    .filter((question) => moduleId === "all" || question.moduleId === moduleId)
    .filter((question) => topic === "all" || question.topic === topic)

  function incorrectCount(questionId: string) {
    return attempts.filter((attempt) => attempt.questionId === questionId && !attempt.correct)
      .length
  }

  function submitRetry(question: Question) {
    if (!choiceId) return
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
    if (correct) {
      store.clearMistake(question.id)
      setMastered(question.id, true)
      setMasteredIds(listMastered())
      setRetryNote(question.explanation)
    } else {
      store.recordMistake(question.id)
      setRetryNote("Not this one. The stronger response is still in the lesson.")
    }
    store.touchStreak()
    setChoiceId(null)
    reload()
  }

  return (
    <VStack gap={6} align="stretch" className="mx-auto max-w-2xl">
      <header>
        <VStack gap={2} align="stretch">
          <Heading level={1} className="w-fit border-b-2 border-accent pb-1">
            Review
          </Heading>
          <Text as="p" type="supporting" color="secondary" display="block">
            Wrong answers stay here until you retry them correctly. Bookmarks stay until you remove
            them.
          </Text>
        </VStack>
      </header>
      <HStack gap={4} className="flex-wrap">
        <label className="flex flex-col gap-1">
          <Text type="supporting" color="secondary">
            Show
          </Text>
          <select
            className="rounded-lg border border-border bg-body px-2 py-1 text-sm text-primary"
            value={view}
            onChange={(event) => setView(event.target.value as View)}
          >
            <option value="mistakes">Mistakes</option>
            <option value="mastered">Mastered</option>
            <option value="bookmarks">Bookmarks</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <Text type="supporting" color="secondary">
            Module
          </Text>
          <select
            className="rounded-lg border border-border bg-body px-2 py-1 text-sm text-primary"
            value={moduleId}
            onChange={(event) => {
              const value = event.target.value
              setModuleId(value === "all" || isModuleId(value) ? value : "all")
              setTopic("all")
            }}
          >
            <option value="all">All modules</option>
            {modules.map((mod) => (
              <option key={mod.id} value={mod.id}>
                {mod.title}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <Text type="supporting" color="secondary">
            Topic
          </Text>
          <select
            className="rounded-lg border border-border bg-body px-2 py-1 text-sm text-primary"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          >
            <option value="all">All topics</option>
            {topics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </HStack>
      {questions.length === 0 ? (
        <Text as="p" type="supporting" color="secondary">
          Nothing in this list.
        </Text>
      ) : (
        <ul className="flex flex-col gap-4">
          {questions.map((question) => {
            const open = retryId === question.id
            const isMastered = mastered.includes(question.id)
            return (
              <li key={question.id} className="flex flex-col gap-2 border-b border-border pb-4">
                <Text type="supporting" color="secondary">
                  {question.moduleId} · {question.topic}
                </Text>
                <Text as="p" type="large" display="block">
                  {question.prompt}
                </Text>
                <Text type="supporting" color="secondary">
                  Incorrect {incorrectCount(question.id)}
                  {isMastered ? " · Mastered" : ""}
                </Text>
                <HStack gap={2} className="flex-wrap">
                  <Button
                    label={open ? "Close retry" : "Retry"}
                    variant="secondary"
                    onClick={() => {
                      setRetryId(open ? null : question.id)
                      setChoiceId(null)
                      setRetryNote(null)
                    }}
                  />
                  <Button
                    label={isMastered ? "Mastered" : "Mark mastered"}
                    variant="ghost"
                    onClick={() => {
                      const next = !isMastered
                      setMastered(question.id, next)
                      if (next) store.clearMistake(question.id)
                      setMasteredIds(listMastered())
                      reload()
                    }}
                  />
                  <Button
                    label={
                      desk.bookmarks.includes(question.id) ? "Bookmarked" : "Bookmark"
                    }
                    variant="ghost"
                    onClick={() => {
                      store.toggleBookmark(question.id)
                      reload()
                    }}
                  />
                </HStack>
                {open && (
                  <VStack gap={2} align="stretch">
                    {question.choices.map((choice) => (
                      <Button
                        key={choice.id}
                        label={
                          (choiceId === choice.id ? "Selected: " : "") + choice.text
                        }
                        variant="secondary"
                        width="100%"
                        onClick={() => setChoiceId(choice.id)}
                      />
                    ))}
                    <Button
                      label="Submit retry"
                      variant="primary"
                      isDisabled={!choiceId}
                      onClick={() => submitRetry(question)}
                    />
                    {retryNote && (
                      <Text as="p" display="block">
                        {retryNote}
                      </Text>
                    )}
                  </VStack>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </VStack>
  )
}