"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { ShapeStage } from "@/components/reasoning/ShapeStage"
import { getModule, getQuestion } from "@/content/registry"
import { Button } from "@/components/ui/button"
import { getModuleSpec } from "@/lib/exam-spec"
import {
  type ActiveSitting,
  bankShortfallNote,
  createMockSitting,
  createModuleSitting,
  formatRemaining,
  getMockModuleState,
  loadActiveSitting,
  loadExamSpecOverrides,
  lockModuleAndAdvance,
  remainingMs,
  saveActiveSitting,
  saveLastExamReview,
  scoreAnswers,
  sittingMatchesMock,
  sittingMatchesModule,
} from "@/lib/exam-sitting"
import { localProgressStore } from "@/lib/storage"
import type { Module, ModuleId, Passage, Question } from "@/lib/types"
import { cn } from "@/lib/utils"

function useExamClock(endsAt: number | null, onExpire: () => void) {
  const [now, setNow] = useState(() => Date.now())
  const expired = useRef(false)

  useEffect(() => {
    if (endsAt === null) return
    if (remainingMs(endsAt) <= 0) {
      if (!expired.current) {
        expired.current = true
        onExpire()
      }
      return
    }
    expired.current = false
    const id = window.setInterval(() => {
      const next = Date.now()
      setNow(next)
      if (remainingMs(endsAt, next) <= 0) {
        window.clearInterval(id)
        if (!expired.current) {
          expired.current = true
          onExpire()
        }
      }
    }, 250)
    return () => window.clearInterval(id)
  }, [endsAt, onExpire])

  if (endsAt === null) return { label: "—", ms: 0 }
  const ms = remainingMs(endsAt, now)
  return { label: formatRemaining(ms), ms }
}

type QuestionPaneProps = {
  module: Module
  question: Question
  passage: Passage | null
  index: number
  total: number
  choiceId: string | null
  marked: boolean
  locked: boolean
  onChoose: (id: string) => void
  onToggleMark: () => void
}

function QuestionPane({
  module,
  question,
  passage,
  index,
  total,
  choiceId,
  marked,
  locked,
  onChoose,
  onToggleMark,
}: QuestionPaneProps) {
  return (
    <article className="flex flex-col gap-4 pb-24">
      <div className="flex flex-wrap items-center gap-2 text-xs text-graphite">
        <span>{module.title}</span>
        <span>
          Item {index + 1} of {total}
        </span>
      </div>
      {passage && (
        <blockquote className="border-l-2 border-brass pl-4">
          <p className="font-serif text-base leading-7">{passage.body}</p>
        </blockquote>
      )}
      {question.visual ? <ShapeStage visual={question.visual} /> : null}
      <p className="text-sm leading-6 text-ink">{question.prompt}</p>
      <ul className="flex flex-col gap-2">
        {question.choices.map((choice) => {
          const selected = choiceId === choice.id
          return (
            <li key={choice.id}>
              <Button
                type="button"
                variant={selected ? "default" : "outline"}
                className="h-auto w-full justify-start px-4 py-2 text-left"
                disabled={locked}
                onClick={() => onChoose(choice.id)}
              >
                {choice.text}
              </Button>
            </li>
          )
        })}
      </ul>
      <Button
        type="button"
        variant="ghost"
        disabled={locked}
        onClick={onToggleMark}
      >
        {marked ? "Unmark review" : "Mark for review"}
      </Button>
    </article>
  )
}

function NavGrid({
  questionIds,
  answers,
  marked,
  currentIndex,
  locked,
  onJump,
}: {
  questionIds: string[]
  answers: Record<string, string | null>
  marked: string[]
  currentIndex: number
  locked: boolean
  onJump: (index: number) => void
}) {
  return (
    <nav aria-label="Question navigation" className="flex flex-wrap gap-2">
      {questionIds.map((id, i) => {
        const answered = answers[id] != null
        const review = marked.includes(id)
        return (
          <button
            key={id}
            type="button"
            disabled={locked}
            className={cn(
              "min-w-8 rounded border border-line px-2 py-1 text-xs",
              i === currentIndex && "border-brass bg-brass/20 text-ink",
              answered && "font-medium",
              review && "underline",
            )}
            onClick={() => onJump(i)}
          >
            {i + 1}
          </button>
        )
      })}
    </nav>
  )
}

function applyMistakes(items: ReturnType<typeof scoreAnswers>["items"]) {
  for (const item of items) {
    if (item.choiceId === item.correctChoiceId) {
      localProgressStore.clearMistake(item.questionId)
    } else {
      localProgressStore.recordMistake(item.questionId)
    }
  }
}

function finishModuleSubmit(
  moduleId: ModuleId,
  questionIds: string[],
  answers: Record<string, string | null>,
  router: ReturnType<typeof useRouter>,
) {
  const { score, total, items } = scoreAnswers(questionIds, answers, getQuestion)
  const at = new Date().toISOString()
  localProgressStore.saveExamResult({
    id: crypto.randomUUID(),
    at,
    score,
    total,
    moduleId,
  })
  saveLastExamReview({ at, score, total, moduleId, items })
  applyMistakes(items)
  saveActiveSitting(null)
  router.push("/exam/results")
}

function finishMockSubmit(
  sitting: ActiveSitting,
  router: ReturnType<typeof useRouter>,
) {
  if (!sitting.modules) return
  let totalScore = 0
  let totalItems = 0
  const allItems: ReturnType<typeof scoreAnswers>["items"] = []
  const at = new Date().toISOString()

  for (const mod of sitting.modules) {
    const part = scoreAnswers(mod.questionIds, mod.answers, getQuestion)
    totalScore += part.score
    totalItems += part.total
    allItems.push(...part.items)
    localProgressStore.saveExamResult({
      id: crypto.randomUUID(),
      at,
      score: part.score,
      total: part.total,
      moduleId: mod.moduleId,
    })
  }

  localProgressStore.saveExamResult({
    id: crypto.randomUUID(),
    at,
    score: totalScore,
    total: totalItems,
  })
  saveLastExamReview({
    at,
    score: totalScore,
    total: totalItems,
    items: allItems,
  })
  applyMistakes(allItems)
  saveActiveSitting(null)
  router.push("/exam/results")
}

function SittingFooter({
  clockLabel,
  answered,
  total,
  locked,
  primaryLabel,
  onPrimary,
}: {
  clockLabel: string
  answered: number
  total: number
  locked: boolean
  primaryLabel: string
  onPrimary: () => void
}) {
  return (
    <footer className="fixed inset-x-0 bottom-0 border-t border-line bg-paper px-4 py-3">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
        <p className="text-sm tabular-nums text-ink">{clockLabel}</p>
        <p className="text-xs text-graphite">
          {answered} / {total} answered
        </p>
        <Button type="button" disabled={locked} onClick={onPrimary}>
          {primaryLabel}
        </Button>
      </div>
    </footer>
  )
}

export function ExamModuleSession({ moduleId }: { moduleId: ModuleId }) {
  const router = useRouter()
  const module = getModule(moduleId)
  const spec = useMemo(() => loadExamSpecOverrides(), [])
  const [sitting, setSitting] = useState<ActiveSitting | null>(null)
  const [ready, setReady] = useState(false)
  const finishing = useRef(false)

  useEffect(() => {
    const existing = loadActiveSitting()
    if (sittingMatchesModule(existing, moduleId)) {
      setSitting(existing)
    } else {
      setSitting(createModuleSitting(moduleId, spec))
    }
    setReady(true)
  }, [moduleId, spec])

  useEffect(() => {
    if (!sitting || sitting.submitted) return
    saveActiveSitting(sitting)
  }, [sitting])

  const bankNote = useMemo(() => {
    if (!module) return null
    const configured = getModuleSpec(moduleId, spec).questionCount
    return bankShortfallNote(module.questions.length, configured)
  }, [module, moduleId, spec])

  const submitModule = useCallback(() => {
    if (!sitting || finishing.current) return
    finishing.current = true
    finishModuleSubmit(moduleId, sitting.questionIds, sitting.answers, router)
  }, [moduleId, router, sitting])

  const endsAt = sitting?.endsAt ?? null
  const onExpire = useCallback(() => submitModule(), [submitModule])
  const clock = useExamClock(sitting ? endsAt : null, onExpire)

  if (!module || !ready || !sitting) {
    return <p className="text-sm text-graphite">Loading sitting…</p>
  }

  if (sitting.questionIds.length === 0) {
    return (
      <p className="text-sm text-graphite">
        This module has no practice items yet.
      </p>
    )
  }

  const questionId = sitting.questionIds[sitting.currentIndex]
  const question = getQuestion(questionId)
  if (!question) {
    return (
      <p className="text-sm text-graphite">This item could not be loaded.</p>
    )
  }

  const passage =
    module.passages.find((p) => p.id === question.passageId) ?? null
  const choiceId = sitting.answers[questionId] ?? null
  const answered = sitting.questionIds.filter(
    (id) => sitting.answers[id] != null,
  ).length
  const locked = finishing.current || clock.ms <= 0

  function updateSitting(patch: Partial<ActiveSitting>) {
    setSitting((s) => (s ? { ...s, ...patch } : s))
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-graphite">Timed module sitting</p>
        <h1 className="text-xl font-medium text-ink">{module.title}</h1>
        {bankNote && (
          <p className="text-xs leading-5 text-graphite">{bankNote}</p>
        )}
      </header>

      <NavGrid
        questionIds={sitting.questionIds}
        answers={sitting.answers}
        marked={sitting.marked}
        currentIndex={sitting.currentIndex}
        locked={locked}
        onJump={(i) => updateSitting({ currentIndex: i })}
      />

      <QuestionPane
        module={module}
        question={question}
        passage={passage}
        index={sitting.currentIndex}
        total={sitting.questionIds.length}
        choiceId={choiceId}
        marked={sitting.marked.includes(questionId)}
        locked={locked}
        onChoose={(id) =>
          updateSitting({
            answers: { ...sitting.answers, [questionId]: id },
          })
        }
        onToggleMark={() => {
          const set = new Set(sitting.marked)
          if (set.has(questionId)) set.delete(questionId)
          else set.add(questionId)
          updateSitting({ marked: [...set] })
        }}
      />

      <SittingFooter
        clockLabel={clock.label}
        answered={answered}
        total={sitting.questionIds.length}
        locked={locked}
        primaryLabel="Submit"
        onPrimary={submitModule}
      />
    </div>
  )
}

export function ExamMockSession() {
  const router = useRouter()
  const spec = useMemo(() => loadExamSpecOverrides(), [])
  const [sitting, setSitting] = useState<ActiveSitting | null>(null)
  const [ready, setReady] = useState(false)
  const finishing = useRef(false)

  useEffect(() => {
    const existing = loadActiveSitting()
    if (sittingMatchesMock(existing)) {
      setSitting(existing)
    } else {
      setSitting(createMockSitting(spec))
    }
    setReady(true)
  }, [spec])

  useEffect(() => {
    if (!sitting || sitting.submitted) return
    saveActiveSitting(sitting)
  }, [sitting])

  const moduleState = sitting ? getMockModuleState(sitting) : null
  const module = moduleState ? getModule(moduleState.moduleId) : null

  const completeMock = useCallback(
    (final: ActiveSitting) => {
      if (finishing.current) return
      finishing.current = true
      finishMockSubmit(final, router)
    },
    [router],
  )

  const submitAll = useCallback(() => {
    if (!sitting) return
    completeMock({ ...sitting, submitted: true })
  }, [completeMock, sitting])

  const onExpire = useCallback(() => {
    if (!sitting) return
    const next = lockModuleAndAdvance(sitting, spec)
    if (next.submitted) {
      completeMock(next)
      return
    }
    setSitting(next)
  }, [completeMock, sitting, spec])

  const endsAt =
    moduleState?.locked || !moduleState ? null : moduleState.endsAt

  const clock = useExamClock(sitting && moduleState ? endsAt : null, onExpire)

  if (!ready || !sitting || !moduleState || !module) {
    return <p className="text-sm text-graphite">Loading mock sitting…</p>
  }

  if (moduleState.questionIds.length === 0) {
    return (
      <p className="text-sm text-graphite">
        Module {module.title} has no practice items.
      </p>
    )
  }

  const questionId = moduleState.questionIds[sitting.currentIndex]
  const question = getQuestion(questionId)
  if (!question) {
    return (
      <p className="text-sm text-graphite">This item could not be loaded.</p>
    )
  }

  const passage =
    module.passages.find((p) => p.id === question.passageId) ?? null
  const choiceId = moduleState.answers[questionId] ?? null
  const answered = moduleState.questionIds.filter(
    (id) => moduleState.answers[id] != null,
  ).length
  const locked = moduleState.locked || finishing.current || clock.ms <= 0

  const bankNote = bankShortfallNote(
    module.questions.length,
    getModuleSpec(module.id, spec).questionCount,
  )

  function updateMock(patch: {
    currentIndex?: number
    answers?: Record<string, string | null>
    marked?: string[]
  }) {
    if (!sitting?.modules) return
    const index = sitting.currentModuleIndex ?? 0
    const modules = sitting.modules.map((m, i) =>
      i === index
        ? {
            ...m,
            answers: patch.answers ?? m.answers,
            marked: patch.marked ?? m.marked,
          }
        : m,
    )
    setSitting({
      ...sitting,
      modules,
      currentIndex: patch.currentIndex ?? sitting.currentIndex,
      endsAt: modules[index]?.endsAt ?? sitting.endsAt,
    })
  }

  const moduleIndex = sitting.currentModuleIndex ?? 0
  const moduleTotal = sitting.modules?.length ?? 0
  const isLast = moduleIndex === moduleTotal - 1

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-graphite">
          Full mock · section {moduleIndex + 1} of {moduleTotal}
        </p>
        <h1 className="text-xl font-medium text-ink">{module.title}</h1>
        {bankNote && (
          <p className="text-xs leading-5 text-graphite">{bankNote}</p>
        )}
      </header>

      <NavGrid
        questionIds={moduleState.questionIds}
        answers={moduleState.answers}
        marked={moduleState.marked}
        currentIndex={sitting.currentIndex}
        locked={locked}
        onJump={(i) => updateMock({ currentIndex: i })}
      />

      <QuestionPane
        module={module}
        question={question}
        passage={passage}
        index={sitting.currentIndex}
        total={moduleState.questionIds.length}
        choiceId={choiceId}
        marked={moduleState.marked.includes(questionId)}
        locked={locked}
        onChoose={(id) =>
          updateMock({
            answers: { ...moduleState.answers, [questionId]: id },
          })
        }
        onToggleMark={() => {
          const set = new Set(moduleState.marked)
          if (set.has(questionId)) set.delete(questionId)
          else set.add(questionId)
          updateMock({ marked: [...set] })
        }}
      />

      {isLast ? (
        <SittingFooter
          clockLabel={clock.label}
          answered={answered}
          total={moduleState.questionIds.length}
          locked={locked}
          primaryLabel="Submit mock"
          onPrimary={submitAll}
        />
      ) : (
        <footer className="fixed inset-x-0 bottom-0 border-t border-line bg-paper px-4 py-3">
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
            <p className="text-sm tabular-nums text-ink">{clock.label}</p>
            <p className="text-xs text-graphite">
              {answered} / {moduleState.questionIds.length} answered
            </p>
            <p className="text-xs text-graphite">Next section when time ends</p>
          </div>
        </footer>
      )}
    </div>
  )
}