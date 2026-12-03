"use client"

import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { listModules } from "@/content/registry"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  MOCK_MODULE_ORDER,
  DEFAULT_EXAM_SPEC,
  type ExamSpec,
  type ExamSpecOverrides,
  parseOverridesFromStorage,
  totalMinutes,
  totalQuestions,
  getModuleSpec,
} from "@/lib/exam-spec"
import type { ModuleId } from "@/lib/types"
import {
  loadExamSpecOverrides,
  saveExamSpecOverrides,
} from "@/lib/exam-sitting"
import { cn } from "@/lib/utils"

export function ExamLanding() {
  const [spec, setSpec] = useState<ExamSpec>(DEFAULT_EXAM_SPEC)
  const [draft, setDraft] = useState<Record<ModuleId, { q: string; m: string }>>(
    () =>
      Object.fromEntries(
        MOCK_MODULE_ORDER.map((id) => [
          id,
          {
            q: String(DEFAULT_EXAM_SPEC[id].questionCount),
            m: String(DEFAULT_EXAM_SPEC[id].minutes),
          },
        ]),
      ) as Record<ModuleId, { q: string; m: string }>,
  )

  const refreshSpec = useCallback(() => {
    const resolved = loadExamSpecOverrides()
    setSpec(resolved)
    setDraft(
      Object.fromEntries(
        MOCK_MODULE_ORDER.map((id) => [
          id,
          {
            q: String(getModuleSpec(id, resolved).questionCount),
            m: String(getModuleSpec(id, resolved).minutes),
          },
        ]),
      ) as Record<ModuleId, { q: string; m: string }>,
    )
  }, [])

  useEffect(() => {
    refreshSpec()
  }, [refreshSpec])

  const modules = listModules()
  const byId = new Map(modules.map((m) => [m.id, m]))

  function applyDraft() {
    const overrides: ExamSpecOverrides = {}
    for (const id of MOCK_MODULE_ORDER) {
      const row = draft[id]
      const q = Number.parseInt(row.q, 10)
      const m = Number.parseInt(row.m, 10)
      const patch: ExamSpecOverrides[ModuleId] = {}
      if (Number.isInteger(q) && q >= 1) patch.questionCount = q
      if (Number.isInteger(m) && m >= 1) patch.minutes = m
      if (Object.keys(patch).length > 0) overrides[id] = patch
    }
    saveExamSpecOverrides(
      Object.keys(overrides).length > 0 ? overrides : null,
    )
    refreshSpec()
  }

  function resetDefaults() {
    saveExamSpecOverrides(null)
    refreshSpec()
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium text-ink">Exam sitting</h1>
        <p className="text-sm leading-6 text-graphite">
          Personal practice with configurable counts and clocks. This layout is
          not an official Civil Service examination format. Items here are
          study material, not official CSC questions.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-base font-medium text-ink">Module sittings</h2>
        <ul className="flex flex-col gap-3">
          {MOCK_MODULE_ORDER.map((id) => {
            const mod = byId.get(id)
            if (!mod) return null
            const ms = getModuleSpec(id, spec)
            return (
              <li
                key={id}
                className="flex flex-col gap-1 border-b border-line pb-3 last:border-0"
              >
                <Link href={`/exam/${id}`} className="text-sm font-medium text-ink">
                  {mod.title}
                </Link>
                <p className="text-xs text-graphite">
                  {ms.questionCount} items · {ms.minutes} minutes
                </p>
              </li>
            )
          })}
        </ul>
        <Link
          href="/exam/mock"
          className={cn(buttonVariants(), "inline-flex w-fit")}
        >
          Full mock ({totalQuestions(spec)} items, {totalMinutes(spec)} minutes)
        </Link>
      </section>

      <section className="flex flex-col gap-4 border-t border-line pt-6">
        <h2 className="text-base font-medium text-ink">Exam settings</h2>
        <p className="text-xs leading-5 text-graphite">
          Override question counts and minutes per module. Empty or invalid
          values use defaults. Positive integers only.
        </p>
        <div className="flex flex-col gap-4">
          {MOCK_MODULE_ORDER.map((id) => {
            const mod = byId.get(id)
            return (
              <fieldset key={id} className="flex flex-col gap-2">
                <legend className="text-sm text-ink">{mod?.title ?? id}</legend>
                <div className="flex flex-wrap gap-4">
                  <label className="flex flex-col gap-1 text-xs text-graphite">
                    Questions
                    <input
                      type="number"
                      min={1}
                      className="w-24 rounded-lg border border-line bg-paper px-2 py-1 text-sm text-ink"
                      value={draft[id].q}
                      onChange={(e) =>
                        setDraft((d) => ({
                          ...d,
                          [id]: { ...d[id], q: e.target.value },
                        }))
                      }
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs text-graphite">
                    Minutes
                    <input
                      type="number"
                      min={1}
                      className="w-24 rounded-lg border border-line bg-paper px-2 py-1 text-sm text-ink"
                      value={draft[id].m}
                      onChange={(e) =>
                        setDraft((d) => ({
                          ...d,
                          [id]: { ...d[id], m: e.target.value },
                        }))
                      }
                    />
                  </label>
                </div>
              </fieldset>
            )
          })}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Button type="button" onClick={applyDraft}>
            Save settings
          </Button>
          <Button type="button" variant="ghost" onClick={resetDefaults}>
            Reset to defaults
          </Button>
        </div>
      </section>
    </div>
  )
}