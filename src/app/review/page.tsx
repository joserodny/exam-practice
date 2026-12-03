"use client"

import { useMemo, useState } from "react"
import { getQuestion, isModuleId, listModules } from "@/content/registry"
import { Button } from "@/components/ui/button"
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
    return <p className="text-sm text-graphite">Opening your desk…</p>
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
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="w-fit border-b-2 border-brass pb-1 text-2xl font-medium text-ink">
          Review
        </h1>
        <p className="text-sm leading-6 text-graphite">
          Wrong answers stay here until you retry them correctly. Bookmarks stay until you remove
          them.
        </p>
      </header>
      <div className="flex flex-wrap gap-4">
        <label className="flex flex-col gap-1 text-xs text-graphite">
          Show
          <select
            className="rounded-lg border border-line bg-paper px-2 py-1 text-sm text-ink"
            value={view}
            onChange={(event) => setView(event.target.value as View)}
          >
            <option value="mistakes">Mistakes</option>
            <option value="mastered">Mastered</option>
            <option value="bookmarks">Bookmarks</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs text-graphite">
          Module
          <select
            className="rounded-lg border border-line bg-paper px-2 py-1 text-sm text-ink"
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
        <label className="flex flex-col gap-1 text-xs text-graphite">
          Topic
          <select
            className="rounded-lg border border-line bg-paper px-2 py-1 text-sm text-ink"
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
      </div>
      {questions.length === 0 ? (
        <p className="text-sm text-graphite">Nothing in this list.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {questions.map((question) => {
            const open = retryId === question.id
            const isMastered = mastered.includes(question.id)
            return (
              <li key={question.id} className="flex flex-col gap-2 border-b border-line pb-4">
                <p className="text-xs text-graphite">
                  {question.moduleId} · {question.topic}
                </p>
                <p className="font-serif text-base leading-7">{question.prompt}</p>
                <p className="text-xs text-graphite">
                  Incorrect {incorrectCount(question.id)}
                  {isMastered ? " · Mastered" : ""}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setRetryId(open ? null : question.id)
                      setChoiceId(null)
                      setRetryNote(null)
                    }}
                  >
                    {open ? "Close retry" : "Retry"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      const next = !isMastered
                      setMastered(question.id, next)
                      if (next) store.clearMistake(question.id)
                      setMasteredIds(listMastered())
                      reload()
                    }}
                  >
                    {isMastered ? "Mastered" : "Mark mastered"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      store.toggleBookmark(question.id)
                      reload()
                    }}
                  >
                    {desk.bookmarks.includes(question.id) ? "Bookmarked" : "Bookmark"}
                  </Button>
                </div>
                {open && (
                  <div className="flex flex-col gap-2">
                    {question.choices.map((choice) => (
                      <Button
                        key={choice.id}
                        type="button"
                        variant="outline"
                        className="h-auto w-full justify-start px-4 py-2 text-left"
                        onClick={() => setChoiceId(choice.id)}
                      >
                        {choiceId === choice.id ? "Selected: " : ""}
                        {choice.text}
                      </Button>
                    ))}
                    <Button type="button" onClick={() => submitRetry(question)} disabled={!choiceId}>
                      Submit retry
                    </Button>
                    {retryNote && <p className="text-sm leading-6">{retryNote}</p>}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
