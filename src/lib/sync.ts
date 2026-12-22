import type { SupabaseClient } from "@supabase/supabase-js"
import { STORAGE_PREFIX, storageKeys } from "@/lib/storage"

export const STORAGE_CHANGE_EVENT = "exam-practice:local-write"
export const SYNC_APPLIED_EVENT = "exam-practice:synced"

export function notifyLocalStorageWrite() {
  if (typeof window === "undefined") return
  window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT))
}

export function exportLocalState(): Record<string, string> {
  if (typeof window === "undefined") return {}
  const out: Record<string, string> = {}
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i)
    if (!key?.startsWith(STORAGE_PREFIX)) continue
    const value = window.localStorage.getItem(key)
    if (value !== null) out[key] = value
  }
  return out
}

function coerceRemoteState(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {}
  const out: Record<string, string> = {}
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!key.startsWith(STORAGE_PREFIX)) continue
    if (typeof value === "string") out[key] = value
  }
  return out
}

export function applyRemoteState(remote: Record<string, string>) {
  if (typeof window === "undefined") return
  for (const [key, value] of Object.entries(remote)) {
    if (!key.startsWith(STORAGE_PREFIX)) continue
    window.localStorage.setItem(key, value)
  }
  const theme = remote[storageKeys.theme]
  if (theme === "light" || theme === "dark") {
    document.documentElement.classList.toggle("dark", theme === "dark")
    document.documentElement.dataset.theme = theme
  }
  window.dispatchEvent(new Event(SYNC_APPLIED_EVENT))
}

function hasLocalStudyKeys(): boolean {
  return Object.keys(exportLocalState()).length > 0
}

function mergeStates(local: Record<string, string>, remote: Record<string, string>) {
  const merged = { ...remote, ...local }
  for (const key of [storageKeys.completedLessons, storageKeys.bookmarks, storageKeys.mistakes]) {
    try {
      const localItems: unknown = JSON.parse(local[key] ?? "[]")
      const remoteItems: unknown = JSON.parse(remote[key] ?? "[]")
      if (Array.isArray(localItems) && Array.isArray(remoteItems)) {
        merged[key] = JSON.stringify([...new Set([...remoteItems, ...localItems])])
      }
    } catch {
      merged[key] = local[key] ?? remote[key]
    }
  }
  for (const key of [storageKeys.answers, storageKeys.examResults]) {
    try {
      const localItems: unknown = JSON.parse(local[key] ?? "[]")
      const remoteItems: unknown = JSON.parse(remote[key] ?? "[]")
      if (Array.isArray(localItems) && Array.isArray(remoteItems)) {
        const items = new Map<string, unknown>()
        for (const item of [...remoteItems, ...localItems]) {
          const id = item && typeof item === "object" && "id" in item ? String(item.id) : JSON.stringify(item)
          items.set(id, item)
        }
        merged[key] = JSON.stringify([...items.values()])
      }
    } catch {
      merged[key] = local[key] ?? remote[key]
    }
  }
  return merged
}

export async function pullOrSeedUserState(
  supabase: SupabaseClient,
  userId: string,
) {
  const { data, error } = await supabase
    .from("user_study_state")
    .select("state")
    .eq("user_id", userId)
    .maybeSingle()

  if (error) throw error

  const remote = coerceRemoteState(data?.state)
  const local = exportLocalState()
  const merged = mergeStates(local, remote)
  applyRemoteState(merged)
  if (Object.keys(merged).length > 0) await pushUserState(supabase, userId)
}

export async function pushUserState(supabase: SupabaseClient, userId: string) {
  const state = exportLocalState()
  const { error } = await supabase.from("user_study_state").upsert({
    user_id: userId,
    state,
    updated_at: new Date().toISOString(),
  })
  if (error) throw error
}
