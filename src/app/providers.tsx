"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import Link from "next/link"
import { themes, defaultThemeSlug } from "../astryx-themes"
import { Theme } from "@astryxdesign/core/theme"
import { LinkProvider } from "@astryxdesign/core/Link"
import { storageKeys } from "@/lib/storage"
import { notifyLocalStorageWrite, SYNC_APPLIED_EVENT } from "@/lib/sync"
import { AuthProvider } from "@/lib/auth"

type ThemeMode = "light" | "dark"

const ThemeContext = createContext<{
  theme: ThemeMode
  toggleTheme: () => void
}>({ theme: "light", toggleTheme: () => {} })

export function useTheme() {
  return useContext(ThemeContext)
}

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light")

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light")

    function onSynced() {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light")
    }
    window.addEventListener(SYNC_APPLIED_EVENT, onSynced)
    return () => window.removeEventListener(SYNC_APPLIED_EVENT, onSynced)
  }, [])

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark"
    document.documentElement.classList.toggle("dark", next === "dark")
    document.documentElement.dataset.theme = next
    window.localStorage.setItem(storageKeys.theme, next)
    notifyLocalStorageWrite()
    setTheme(next)
  }

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={theme}>
      <LinkProvider component={Link}>
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
          <AuthProvider>{children}</AuthProvider>
        </ThemeContext.Provider>
      </LinkProvider>
    </Theme>
  )
}