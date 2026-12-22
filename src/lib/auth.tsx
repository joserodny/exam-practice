"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import type { User } from "@supabase/supabase-js"
import { getSupabaseClient } from "@/lib/supabase"
import {
  pullOrSeedUserState,
  pushUserState,
  STORAGE_CHANGE_EVENT,
} from "@/lib/sync"

type AuthContextValue = {
  user: User | null
  loading: boolean
  configured: boolean
  syncing: boolean
  syncError: string | null
  signIn: (email: string, password: string) => Promise<string | null>
  signUp: (email: string, password: string) => Promise<string | null>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  configured: false,
  syncing: false,
  syncError: null,
  signIn: async () => "Supabase is not configured.",
  signUp: async () => "Supabase is not configured.",
  signOut: async () => {},
})

export function useAuth() {
  return useContext(AuthContext)
}

function authErrorMessage(error: { message: string } | null): string | null {
  return error?.message ?? null
}

const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
)

export function AuthProvider({ children }: { children: ReactNode }) {
  const configured = supabaseConfigured
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(configured)
  const [syncing, setSyncing] = useState(false)
  const [syncError, setSyncError] = useState<string | null>(null)
  const pushTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const userIdRef = useRef<string | null>(null)

  const runPull = useCallback(async (userId: string) => {
    const supabase = getSupabaseClient()
    if (!supabase) return
    setSyncing(true)
    setSyncError(null)
    try {
      await pullOrSeedUserState(supabase, userId)
    } catch (error) {
      setSyncError(error instanceof Error ? error.message : "Could not sync study progress.")
    } finally {
      setSyncing(false)
    }
  }, [])

  const schedulePush = useCallback((userId: string) => {
    if (pushTimer.current) clearTimeout(pushTimer.current)
    pushTimer.current = setTimeout(() => {
      const supabase = getSupabaseClient()
      if (!supabase) return
      void pushUserState(supabase, userId).catch((error: unknown) => {
        setSyncError(error instanceof Error ? error.message : "Could not sync study progress.")
      })
    }, 800)
  }, [])

  const syncNow = useCallback((userId: string) => {
    const supabase = getSupabaseClient()
    if (!supabase || !navigator.onLine) return
    setSyncing(true)
    setSyncError(null)
    void pushUserState(supabase, userId)
      .catch((error: unknown) => setSyncError(error instanceof Error ? error.message : "Could not sync study progress."))
      .finally(() => setSyncing(false))
  }, [])

  useEffect(() => {
    const supabase = getSupabaseClient()
    if (!supabase) {
      setLoading(false)
      return
    }

    let cancelled = false

    void supabase.auth.getSession().then(({ data }) => {
      if (cancelled) return
      const sessionUser = data.session?.user ?? null
      setUser(sessionUser)
      userIdRef.current = sessionUser?.id ?? null
      setLoading(false)
      if (sessionUser) void runPull(sessionUser.id)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user ?? null
      setUser(sessionUser)
      userIdRef.current = sessionUser?.id ?? null
      setLoading(false)
      if (sessionUser) void runPull(sessionUser.id)
    })

    return () => {
      cancelled = true
      subscription.unsubscribe()
    }
  }, [runPull])

  useEffect(() => {
    if (!user) return

    function onOnline() {
      const userId = userIdRef.current
      if (userId) syncNow(userId)
    }

    function onLocalWrite() {
      const userId = userIdRef.current
      if (!userId) return
      schedulePush(userId)
    }

    window.addEventListener(STORAGE_CHANGE_EVENT, onLocalWrite)
    window.addEventListener("online", onOnline)
    return () => {
      window.removeEventListener(STORAGE_CHANGE_EVENT, onLocalWrite)
      window.removeEventListener("online", onOnline)
      if (pushTimer.current) clearTimeout(pushTimer.current)
    }
  }, [user, schedulePush, syncNow])

  const signIn = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseClient()
    if (!supabase) return "Supabase is not configured."
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return authErrorMessage(error)
  }, [])

  const signUp = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseClient()
    if (!supabase) return "Supabase is not configured."
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) return error.message
    if (data.user && !data.session) {
      return "Check your email to confirm your account."
    }
    return null
  }, [])

  const signOut = useCallback(async () => {
    const supabase = getSupabaseClient()
    if (!supabase) return
    await supabase.auth.signOut()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        configured,
        syncing,
        syncError,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
