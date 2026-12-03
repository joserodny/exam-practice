"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { isModuleId, listModules } from "@/content/registry"
import { Button } from "@/components/ui/button"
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
    return <p className="text-sm text-graphite">Opening the week…</p>
  }

  const studyDates = dates.filter((_, index) => week.slots[index] !== "rest")
  const doneCount = studyDates.filter((date) => week.doneDates.includes(date)).length
  const plannedMinutes = studyDates.length * week.goalMinutes
  const keptMinutes = doneCount * week.goalMinutes

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="w-fit border-b-2 border-brass pb-1 text-2xl font-medium text-ink">
          Planner
        </h1>
        <p className="text-sm leading-6 text-graphite">
          Default week: Mon basic abstract, Tue reading, Wed grammar, Thu advanced abstract, Fri
          management, Sat review, Sun rest. Edits stay on this desk.
        </p>
      </header>
      <p className="text-sm leading-6">
        This week: {doneCount} of {studyDates.length} study days done. {keptMinutes} of{" "}
        {plannedMinutes} minutes at your daily goal.
      </p>
      <form
        className="flex items-end gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          const goal = Number.parseInt(goalDraft, 10)
          if (!Number.isInteger(goal) || goal < 1) return
          save({ ...week, goalMinutes: goal })
        }}
      >
        <label className="flex flex-col gap-1 text-xs text-graphite">
          Daily goal in minutes
          <input
            type="number"
            min={1}
            value={goalDraft}
            onChange={(event) => setGoalDraft(event.target.value)}
            className="w-24 rounded-lg border border-line bg-paper px-2 py-1 text-sm text-ink"
          />
        </label>
        <Button type="submit">Save goal</Button>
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
            <li key={date} className="flex flex-col gap-2 border-b border-line pb-4">
              <p className="text-sm text-ink">
                {label} · {date}
                {done ? " · done" : ""}
              </p>
              <label className="flex flex-col gap-1 text-xs text-graphite">
                Session
                <select
                  className="rounded-lg border border-line bg-paper px-2 py-1 text-sm text-ink"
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
              <div className="flex flex-wrap gap-2">
                {href && (
                  <Link href={href} className="text-sm text-ink">
                    Open session
                  </Link>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    const doneDates = done
                      ? week.doneDates.filter((item) => item !== date)
                      : [...week.doneDates, date]
                    save({ ...week, doneDates })
                  }}
                >
                  {done ? `Undo ${label}` : `Mark ${label} done`}
                </Button>
              </div>
            </li>
          )
        })}
      </ul>
      <Button
        type="button"
        variant="ghost"
        onClick={() => save({ ...week, slots: [...DEFAULT_PLANNER_SLOTS] })}
      >
        Reset week
      </Button>
    </div>
  )
}
