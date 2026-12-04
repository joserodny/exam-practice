"use client"

import { useEffect, useState } from "react"
import { isModuleId, listModules } from "@/content/registry"
import { Button } from "@astryxdesign/core/Button"
import { NumberInput } from "@astryxdesign/core/NumberInput"
import { Heading } from "@astryxdesign/core/Heading"
import { Link } from "@astryxdesign/core/Link"
import { Text } from "@astryxdesign/core/Text"
import { VStack } from "@astryxdesign/core/VStack"
import { HStack } from "@astryxdesign/core/HStack"
import { formatLocalDate } from "@/lib/progress"
import {
  DEFAULT_PLANNER_SLOTS,
  localProgressStore,
  readPlannerWeek,
  writePlannerWeek,
  type PlannerSlot,
  type PlannerWeekState,
} from "@/lib/storage"
import type { PlannerOverride } from "@/lib/types"

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

function monday(date: Date) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const day = copy.getDay()
  const shift = day === 0 ? -6 : 1 - day
  copy.setDate(copy.getDate() + shift)
  return copy
}

function addDays(date: Date, days: number) {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

function weekDates(today = new Date()) {
  const start = monday(today)
  return DAY_LABELS.map((_, index) => formatLocalDate(addDays(start, index)))
}

function syncOverrides(state: PlannerWeekState, dates: string[]) {
  const overrides: PlannerOverride[] = dates.map((date, index) => {
    const slot = state.slots[index]
    const done = state.doneDates.includes(date)
    const note = [slot === "review" || slot === "rest" ? slot : "", done ? "done" : ""]
      .filter(Boolean)
      .join(" ")
    return {
      date,
      moduleId: isModuleId(slot) ? slot : undefined,
      note: note || undefined,
    }
  })
  localProgressStore.setPlannerOverrides(overrides)
}

export default function PlannerPage() {
  const [week, setWeek] = useState<PlannerWeekState | null>(null)
  const [goalDraft, setGoalDraft] = useState("25")
  const dates = weekDates()
  const modules = listModules()

  useEffect(() => {
    const stored = readPlannerWeek()
    setWeek(stored)
    setGoalDraft(String(stored.goalMinutes))
  }, [])

  function save(next: PlannerWeekState) {
    setWeek(next)
    writePlannerWeek(next)
    syncOverrides(next, dates)
  }

  if (!week) {
    return (
      <Text as="p" type="supporting" color="secondary">
        Opening the week…
      </Text>
    )
  }

  const studyDates = dates.filter((_, index) => week.slots[index] !== "rest")
  const doneCount = studyDates.filter((date) => week.doneDates.includes(date)).length
  const plannedMinutes = studyDates.length * week.goalMinutes
  const keptMinutes = doneCount * week.goalMinutes

  return (
    <VStack gap={6} align="stretch" className="mx-auto max-w-2xl">
      <header>
        <VStack gap={2} align="stretch">
          <Heading level={1} className="w-fit border-b-2 border-accent pb-1">
            Planner
          </Heading>
          <Text as="p" type="supporting" color="secondary" display="block">
            Default week: Mon basic abstract, Tue reading, Wed grammar, Thu advanced abstract, Fri
            management, Sat review, Sun rest. Edits stay on this desk.
          </Text>
        </VStack>
      </header>
      <Text as="p" display="block">
        This week: {doneCount} of {studyDates.length} study days done. {keptMinutes} of{" "}
        {plannedMinutes} minutes at your daily goal.
      </Text>
      <form
        className="flex items-end gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          const goal = Number.parseInt(goalDraft, 10)
          if (!Number.isInteger(goal) || goal < 1) return
          save({ ...week, goalMinutes: goal })
        }}
      >
        <NumberInput
          label="Daily goal in minutes"
          value={Number.parseInt(goalDraft, 10) || null}
          onChange={(value) => setGoalDraft(value == null ? "" : String(value))}
          min={1}
          width={96}
        />
        <Button label="Save goal" type="submit" variant="primary" />
      </form>
      <ul className="flex flex-col gap-4">
        {DAY_LABELS.map((label, index) => {
          const date = dates[index]
          const slot = week.slots[index]
          const done = week.doneDates.includes(date)
          const href = isModuleId(slot)
            ? `/practice/${slot}`
            : slot === "review"
              ? "/review"
              : null
          return (
            <li key={date} className="flex flex-col gap-2 border-b border-border pb-4">
              <Text weight="semibold" display="block">
                {label} · {date}
                {done ? " · done" : ""}
              </Text>
              <label className="flex flex-col gap-1">
                <Text type="supporting" color="secondary">
                  Session
                </Text>
                <select
                  className="rounded-lg border border-border bg-body px-2 py-1 text-sm text-primary"
                  value={slot}
                  onChange={(event) => {
                    const slots = [...week.slots]
                    slots[index] = event.target.value as PlannerSlot
                    save({ ...week, slots })
                  }}
                >
                  {modules.map((mod) => (
                    <option key={mod.id} value={mod.id}>
                      {mod.title}
                    </option>
                  ))}
                  <option value="review">Review</option>
                  <option value="rest">Rest</option>
                </select>
              </label>
              <HStack gap={2} className="flex-wrap">
                {href && (
                  <Link href={href} color="primary">
                    Open session
                  </Link>
                )}
                <Button
                  label={done ? `Undo ${label}` : `Mark ${label} done`}
                  variant="ghost"
                  onClick={() => {
                    const doneDates = done
                      ? week.doneDates.filter((item) => item !== date)
                      : [...week.doneDates, date]
                    save({ ...week, doneDates })
                  }}
                />
              </HStack>
            </li>
          )
        })}
      </ul>
      <Button
        label="Reset week"
        variant="ghost"
        onClick={() => save({ ...week, slots: [...DEFAULT_PLANNER_SLOTS] })}
      />
    </VStack>
  )
}