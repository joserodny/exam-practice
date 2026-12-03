"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { ShapeStage } from "@/components/reasoning/ShapeStage"
import { getQuestion, listModules } from "@/content/registry"
import { Button } from "@/components/ui/button"
import {
  DEFAULT_EXAM_SPEC,
  MOCK_MODULE_ORDER,
  getModuleSpec,
  totalMinutes,
} from "@/lib/exam-spec"
import {
  bankShortfallNote,
  formatRemaining,
  loadActiveSitting,
  loadExamSpecOverrides,
  pickQuestionIds,
  remainingMs,
  saveActiveSitting,
  saveLastExamReview,
  type ActiveSitting,
} from "@/lib/exam-sitting"
import {
  readExamDetail,
  writeExamDetail,
  type ExamDetail,
} from "@/lib/storage"
import { localProgressStore } from "@/lib/storage"
import type { ModuleId, Question } from "@/lib/types"
import { cn } from "@/lib/utils"
import { summarizeExam } from "./score"

const RECALL: Record<ModuleId, string> = {
  "basic-abstract": "50 in 15 min",
  reading: "25 in 12 min",
  "advanced-abstract": "20 in 10 min",
  grammar: "25 in 10 min",
  management: "30 in 13 min",
  numerical: "25 in 15 min",
  analytical: "25 in 15 min",
  "general-info": "20 in 10 min",
}

type Paper = {
  id: string
  kind: "module" | "mock"
  moduleId?: ModuleId
  questionIds: string[]
  endsAt: number
  budgetMs: number
  answers: Record<string, string | null>
  marked: string[]
  index: number
  notes: string[]
}

function budgetFromLocation(minutes: number) {
  const seconds = Number(new URLSearchParams(window.location.search).get("seconds"))
  if (Number.isFinite(seconds) && seconds > 0) return seconds * 1000
  return minutes * 60 * 1000
}

function shuffle(ids: string[]) {
  const next = [...ids]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

function paperFromStored(sitting: ActiveSitting): Paper | null {
  if (sitting.submitted || sitting.questionIds.length === 0) return null
  const extra = sitting as ActiveSitting & { budgetMs?: number; notes?: string[] }
  return {
    id: sitting.id,
    kind: sitting.mode,
    moduleId: sitting.moduleId,
    questionIds: sitting.questionIds,
    endsAt: sitting.endsAt,
    budgetMs: extra.budgetMs ?? Math.max(remainingMs(sitting.endsAt), 1000),
    answers: sitting.answers ?? {},
    marked: sitting.marked ?? [],
    index: sitting.currentIndex ?? 0,
    notes: extra.notes ?? [],
  }
}

function persist(paper: Paper) {
  const sitting = {
    id: paper.id,
    mode: paper.kind,
    moduleId: paper.moduleId,
    questionIds: paper.questionIds,
    endsAt: paper.endsAt,
    answers: paper.answers,
    marked: paper.marked,
    currentIndex: paper.index,
    submitted: false,
    configuredCount: paper.questionIds.length,
    budgetMs: paper.budgetMs,
    notes: paper.notes,
  } as ActiveSitting
  saveActiveSitting(sitting)
}

export function ExamDesk({ launch }: { launch?: "mock" | ModuleId } = {}) {
  const [paper, setPaper] = useState<Paper | null>(null)
  const [detail, setDetail] = useState<ExamDetail | null>(null)
  const [ready, setReady] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const paperRef = useRef<Paper | null>(null)
  const finished = useRef(false)
  paperRef.current = paper

  const finish = useCallback((current: Paper) => {
    if (finished.current) return
    finished.current = true
    const questions = current.questionIds
      .map((id) => getQuestion(id))
      .filter((item): item is Question => item !== null)
    const elapsedSeconds = Math.max(
      0,
      Math.round((current.budgetMs - remainingMs(current.endsAt)) / 1000),
    )
    const lessons = listModules().flatMap((mod) => mod.lessons)
    const next = summarizeExam({
      id: current.id,
      at: new Date().toISOString(),
      kind: current.kind,
      moduleId: current.moduleId,
      questions,
      answers: current.answers,
      lessons,
      timeUsedSeconds: elapsedSeconds,
    })
    writeExamDetail(next)
    saveLastExamReview({
      at: next.at,
      score: next.score,
      total: next.total,
      moduleId: next.moduleId,
      items: questions.map((question) => ({
        questionId: question.id,
        choiceId: current.answers[question.id] ?? null,
        correctChoiceId: question.correctChoiceId,
      })),
    })
    localProgressStore.saveExamResult({
      id: next.id,
      at: next.at,
      score: next.score,
      total: next.total,
      moduleId: next.moduleId,
    })
    for (const question of questions) {
      const choiceId = current.answers[question.id] ?? null
      if (!choiceId) continue
      const correct = choiceId === question.correctChoiceId
      localProgressStore.recordAttempt({
        id: crypto.randomUUID(),
        questionId: question.id,
        moduleId: question.moduleId,
        choiceId,
        correct,
        at: next.at,
        mode: "exam",
      })
      if (correct) localProgressStore.clearMistake(question.id)
      else localProgressStore.recordMistake(question.id)
    }
    localProgressStore.touchStreak()
    saveActiveSitting(null)
    setDetail(next)
    setPaper(null)
    setConfirming(false)
  }, [])

  useEffect(() => {
    const stored = loadActiveSitting()
    const resumed = stored ? paperFromStored(stored) : null
    const same =
      resumed !== null &&
      (launch === "mock"
        ? resumed.kind === "mock"
        : launch
          ? resumed.kind === "module" && resumed.moduleId === launch
          : true)
    if (resumed && same) {
      setPaper(resumed)
      finished.current = false
    } else if (launch === "mock") {
      start("mock")
    } else if (launch) {
      start("module", launch)
    }
    setDetail(readExamDetail())
    setReady(true)
  }, [launch])

  useEffect(() => {
    if (!paper) return
    persist(paper)
  }, [paper])

  useEffect(() => {
    if (!paper) return
    const id = window.setInterval(() => {
      const next = Date.now()
      setNow(next)
      const current = paperRef.current
      if (current && remainingMs(current.endsAt, next) <= 0) {
        window.clearInterval(id)
        finish(current)
      }
    }, 250)
    return () => window.clearInterval(id)
  }, [paper?.id, paper?.endsAt, finish])

  function start(kind: "module" | "mock", moduleId?: ModuleId) {
    const spec = loadExamSpecOverrides()
    const notes: string[] = []
    let questionIds: string[] = []
    let minutes = totalMinutes(spec)
    if (kind === "module" && moduleId) {
      const mod = listModules().find((item) => item.id === moduleId)
      const configured = getModuleSpec(moduleId, spec)
      const picked = pickQuestionIds(moduleId, configured.questionCount)
      questionIds = picked.questionIds
      minutes = configured.minutes
      const note = bankShortfallNote(picked.bankSize, configured.questionCount)
      if (note) notes.push(note)
    } else {
      const parts = MOCK_MODULE_ORDER.map((id) => {
        const configured = getModuleSpec(id, spec)
        const picked = pickQuestionIds(id, configured.questionCount)
        const note = bankShortfallNote(picked.bankSize, configured.questionCount)
        if (note) notes.push(`${id}: ${note}`)
        return picked.questionIds
      })
      questionIds = shuffle(parts.flat())
      minutes = totalMinutes(spec)
    }
    if (questionIds.length === 0) return
    const budgetMs = budgetFromLocation(minutes)
    finished.current = false
    setConfirming(false)
    setPaper({
      id: crypto.randomUUID(),
      kind,
      moduleId,
      questionIds,
      endsAt: Date.now() + budgetMs,
      budgetMs,
      answers: {},
      marked: [],
      index: 0,
      notes,
    })
  }

  if (!ready) {
    return <p className="text-sm text-graphite">Opening the sitting…</p>
  }

  if (!paper) {
    return (
      <Setup
        detail={detail}
        onModule={(id) => start("module", id)}
        onMock={() => start("mock")}
      />
    )
  }

  const question = getQuestion(paper.questionIds[paper.index] ?? "")
  const answered = paper.questionIds.filter((id) => paper.answers[id]).length
  const unanswered = paper.questionIds.length - answered
  const ms = remainingMs(paper.endsAt, now)

  function patch(next: Partial<Paper>) {
    setPaper((current) => (current ? { ...current, ...next } : current))
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-graphite">
          {paper.kind === "mock" ? "Full mock" : "Module drill"} · personal practice
        </p>
        <h1 className="text-xl font-medium text-ink">
          {question ? listModules().find((mod) => mod.id === question.moduleId)?.title : "Sitting"}
        </h1>
        <p className="text-sm tabular-nums text-ink" aria-live="polite">
          {formatRemaining(ms)}
        </p>
        <p className="text-xs text-graphite">
          {answered} answered · {unanswered} unanswered · {paper.marked.length} marked
        </p>
        {paper.notes.map((note) => (
          <p key={note} className="text-xs leading-5 text-graphite">
            {note} This drill uses the items the bank actually has.
          </p>
        ))}
      </header>
      <nav aria-label="Questions" className="flex flex-wrap gap-2">
        {paper.questionIds.map((id, index) => {
          const chosen = Boolean(paper.answers[id])
          const marked = paper.marked.includes(id)
          return (
            <button
              key={id}
              type="button"
              className={cn(
                "min-w-8 rounded border border-line px-2 py-1 text-xs",
                index === paper.index && "border-brass text-ink",
                chosen && "bg-secondary",
                marked && "underline",
              )}
              onClick={() => patch({ index })}
            >
              {index + 1}
              <span className="sr-only">{chosen ? ", answered" : ", unanswered"}</span>
            </button>
          )
        })}
      </nav>
      {question && (
        <article className="flex flex-col gap-4">
          <p className="text-xs text-graphite">
            {paper.index + 1} of {paper.questionIds.length} · {question.topic}
          </p>
          {question.passageId && (
            <PassageBody moduleId={question.moduleId} passageId={question.passageId} />
          )}
          {question.visual ? <ShapeStage visual={question.visual} /> : null}
          <p className="font-serif text-base leading-7">{question.prompt}</p>
          <ul className="flex flex-col gap-2">
            {question.choices.map((choice) => {
              const selected = paper.answers[question.id] === choice.id
              return (
                <li key={choice.id}>
                  <Button
                    type="button"
                    variant="outline"
                    className={cn(
                      "h-auto w-full justify-start px-4 py-2 text-left",
                      selected && "border-brass",
                    )}
                    onClick={() =>
                      patch({
                        answers: { ...paper.answers, [question.id]: choice.id },
                      })
                    }
                  >
                    {choice.text}
                  </Button>
                </li>
              )
            })}
          </ul>
        </article>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          onClick={() =>
            patch({
              index: (paper.index + 1) % paper.questionIds.length,
            })
          }
        >
          Skip
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            if (!question) return
            const marked = new Set(paper.marked)
            if (marked.has(question.id)) marked.delete(question.id)
            else marked.add(question.id)
            patch({ marked: [...marked] })
          }}
        >
          {question && paper.marked.includes(question.id) ? "Unmark" : "Mark for review"}
        </Button>
        {confirming ? (
          <div className="flex flex-col gap-2">
            <p className="text-sm leading-6">
              Submit this sitting? {unanswered} blank {unanswered === 1 ? "answer stays" : "answers stay"} blank.
              Blank answers are not marked wrong.
            </p>
            <Button type="button" onClick={() => finish(paper)}>
              Submit sitting
            </Button>
            <Button type="button" variant="ghost" onClick={() => setConfirming(false)}>
              Return to questions
            </Button>
          </div>
        ) : (
          <Button type="button" onClick={() => setConfirming(true)}>
            Submit
          </Button>
        )}
      </div>
    </div>
  )
}

function PassageBody({
  moduleId,
  passageId,
}: {
  moduleId: ModuleId
  passageId: string
}) {
  const passage = listModules()
    .find((mod) => mod.id === moduleId)
    ?.passages.find((item) => item.id === passageId)
  if (!passage) return null
  return (
    <blockquote className="border-l-2 border-brass pl-4">
      <p className="font-serif text-base leading-7">{passage.body}</p>
    </blockquote>
  )
}

function Setup({
  detail,
  onModule,
  onMock,
}: {
  detail: ExamDetail | null
  onModule: (id: ModuleId) => void
  onMock: () => void
}) {
  const modules = listModules()
  const spec = useMemo(() => {
    if (typeof window === "undefined") return DEFAULT_EXAM_SPEC
    return loadExamSpecOverrides()
  }, [])

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="w-fit border-b-2 border-brass pb-1 text-2xl font-medium text-ink">
          Exam
        </h1>
        <p className="text-sm leading-6 text-graphite">
          Personal practice. The counts below are your recollection, not an official timetable:
          basic abstract {RECALL["basic-abstract"]}, reading {RECALL.reading}, advanced abstract{" "}
          {RECALL["advanced-abstract"]}, grammar {RECALL.grammar}, management {RECALL.management}.
          A full mock is {totalMinutes(spec)} minutes. If a bank is shorter, the drill uses the
          whole bank and shows that count.
        </p>
      </header>
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium">Module drill</h2>
        <ul className="flex flex-col gap-3">
          {MOCK_MODULE_ORDER.map((id) => {
            const mod = modules.find((item) => item.id === id)
            if (!mod) return null
            const configured = getModuleSpec(id, spec)
            const actual = Math.min(configured.questionCount, mod.questions.length)
            return (
              <li key={id} className="flex flex-col items-start gap-1 border-b border-line pb-3">
                <p className="text-sm text-ink">{mod.title}</p>
                <p className="text-xs text-graphite">
                  Recalled {RECALL[id]}. This drill: {actual} items, {configured.minutes} min.
                </p>
                <Button type="button" variant="outline" onClick={() => onModule(id)}>
                  Start {mod.title}
                </Button>
              </li>
            )
          })}
        </ul>
        <Button type="button" onClick={onMock}>
          Start full mock
        </Button>
      </section>
      {detail && <ResultView detail={detail} />}
    </div>
  )
}

export function ResultView({ detail }: { detail: ExamDetail }) {
  const minutes = Math.floor(detail.timeUsedSeconds / 60)
  const seconds = detail.timeUsedSeconds % 60
  return (
    <section className="flex flex-col gap-4 border-t border-line pt-6">
      <h2 className="text-base font-medium text-ink">Result</h2>
      <p className="text-sm leading-6">
        Score {detail.score} / {detail.total}. Correct {detail.correct}. Incorrect{" "}
        {detail.incorrect}. Blank {detail.blank}. Accuracy {detail.accuracy}%. Time {minutes}m{" "}
        {seconds}s. Average {detail.averageSeconds}s per question.
      </p>
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">By topic</h3>
        <ul className="flex flex-col gap-1 text-sm">
          {detail.byTopic.map((row) => (
            <li key={`${row.moduleId}-${row.topic}`}>
              {row.topic}: {row.correct} correct, {row.incorrect} incorrect, {row.blank} blank
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">By difficulty</h3>
        <ul className="flex flex-col gap-1 text-sm">
          {detail.byDifficulty.map((row) => (
            <li key={row.difficulty}>
              {row.difficulty}: {row.correct} correct, {row.incorrect} incorrect, {row.blank} blank
            </li>
          ))}
        </ul>
      </div>
      {detail.recommendation && (
        <p className="text-sm leading-6">
          Lesson to review:{" "}
          <Link
            href={`/learn/${detail.recommendation.moduleId}/${detail.recommendation.lessonId}`}
            className="border-b-2 border-brass"
          >
            {detail.recommendation.title}
          </Link>{" "}
          ({detail.recommendation.topic})
        </p>
      )}
    </section>
  )
}
