"use client"

import { useCallback, useEffect, useState } from "react"
import { listModules } from "@/content/registry"
import { Button } from "@astryxdesign/core/Button"
import { NumberInput } from "@astryxdesign/core/NumberInput"
import { Heading } from "@astryxdesign/core/Heading"
import { Link } from "@astryxdesign/core/Link"
import { Text } from "@astryxdesign/core/Text"
import { VStack } from "@astryxdesign/core/VStack"
import { HStack } from "@astryxdesign/core/HStack"
import {
  MOCK_MODULE_ORDER,
  DEFAULT_EXAM_SPEC,
  type ExamSpec,
  type ExamSpecOverrides,
  totalMinutes,
  totalQuestions,
  getModuleSpec,
} from "@/lib/exam-spec"
import type { ModuleId } from "@/lib/types"
import {
  loadExamSpecOverrides,
  saveExamSpecOverrides,
} from "@/lib/exam-sitting"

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
    <VStack gap={6} align="stretch" className="mx-auto max-w-2xl">
      <header>
        <VStack gap={2} align="stretch">
          <Heading level={1}>Exam sitting</Heading>
          <Text as="p" type="supporting" color="secondary" display="block">
            Personal practice with configurable counts and clocks. This layout is
            not an official Civil Service examination format. Items here are
            study material, not official CSC questions.
          </Text>
        </VStack>
      </header>

      <section>
        <Heading level={2}>Module sittings</Heading>
        <ul className="mt-4 flex flex-col gap-3">
          {MOCK_MODULE_ORDER.map((id) => {
            const mod = byId.get(id)
            if (!mod) return null
            const ms = getModuleSpec(id, spec)
            return (
              <li key={id} className="flex flex-col gap-1 border-b border-border pb-3 last:border-0">
                <Link href={`/exam/${id}`} weight="semibold">
                  {mod.title}
                </Link>
                <Text type="supporting" color="secondary">
                  {ms.questionCount} items · {ms.minutes} minutes
                </Text>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 w-fit">
          <Button
            label={`Full mock (${totalQuestions(spec)} items, ${totalMinutes(spec)} minutes)`}
            variant="primary"
            href="/exam/mock"
          />
        </div>
      </section>

      <section className="border-t border-border pt-6">
        <Heading level={2}>Exam settings</Heading>
        <Text as="p" type="supporting" color="secondary" display="block" className="mt-2">
          Override question counts and minutes per module. Empty or invalid
          values use defaults. Positive integers only.
        </Text>
        <VStack gap={4} align="stretch" className="mt-4">
          {MOCK_MODULE_ORDER.map((id) => {
            const mod = byId.get(id)
            return (
              <fieldset key={id} className="flex flex-col gap-2">
                <legend>
                  <Text weight="semibold">{mod?.title ?? id}</Text>
                </legend>
                <HStack gap={4} className="flex-wrap">
                  <NumberInput
                    label="Questions"
                    value={Number.parseInt(draft[id].q, 10) || null}
                    onChange={(value) =>
                      setDraft((d) => ({
                        ...d,
                        [id]: {
                          ...d[id],
                          q: value == null ? "" : String(value),
                        },
                      }))
                    }
                    min={1}
                    width={96}
                  />
                  <NumberInput
                    label="Minutes"
                    value={Number.parseInt(draft[id].m, 10) || null}
                    onChange={(value) =>
                      setDraft((d) => ({
                        ...d,
                        [id]: {
                          ...d[id],
                          m: value == null ? "" : String(value),
                        },
                      }))
                    }
                    min={1}
                    width={96}
                  />
                </HStack>
              </fieldset>
            )
          })}
        </VStack>
        <HStack gap={2} className="mt-4 flex-wrap">
          <Button label="Save settings" variant="primary" onClick={applyDraft} />
          <Button label="Reset to defaults" variant="ghost" onClick={resetDefaults} />
        </HStack>
      </section>
    </VStack>
  )
}