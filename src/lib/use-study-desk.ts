"use client"

import { useCallback, useEffect, useState } from "react"
import { listModules } from "@/content/registry"
import { deriveProgress } from "@/lib/progress"
import { localProgressStore } from "@/lib/storage"
import { SYNC_APPLIED_EVENT } from "@/lib/sync"
import type {
  LessonRef,
  PlannerOverride,
  ProgressSnapshot,
} from "@/lib/types"

export type DeskState = {
  progress: ProgressSnapshot
  lastLesson: LessonRef | null
  completed: string[]
  bookmarks: string[]
  mistakes: string[]
  planner: PlannerOverride[]
}

function readDesk(): DeskState {
  const completed = localProgressStore.listCompletedLessons()
  return {
    completed,
    lastLesson: localProgressStore.getLastLesson(),
    bookmarks: localProgressStore.listBookmarks(),
    mistakes: localProgressStore.listMistakes(),
    planner: localProgressStore.listPlannerOverrides(),
    progress: deriveProgress({
      modules: listModules(),
      completedLessonIds: completed,
      attempts: localProgressStore.listAttempts(),
      examResults: localProgressStore.listExamResults(),
      streak: localProgressStore.getStreak(),
    }),
  }
}

export function useStudyDesk() {
  const [desk, setDesk] = useState<DeskState | null>(null)
  const reload = useCallback(() => {
    setDesk(readDesk())
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  useEffect(() => {
    function onSynced() {
      reload()
    }
    window.addEventListener(SYNC_APPLIED_EVENT, onSynced)
    return () => window.removeEventListener(SYNC_APPLIED_EVENT, onSynced)
  }, [reload])

  return { desk, reload, store: localProgressStore }
}
