"use client"

import { useState } from "react"
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog"
import { Tab, TabList } from "@astryxdesign/core/TabList"
import { TextInput } from "@astryxdesign/core/TextInput"
import { Button } from "@astryxdesign/core/Button"
import { VStack } from "@astryxdesign/core/VStack"
import { Text } from "@astryxdesign/core/Text"
import { useAuth } from "@/lib/auth"

type AuthTab = "sign-in" | "sign-up"

export function AuthDialog({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { signIn, signUp } = useAuth()
  const [tab, setTab] = useState<AuthTab>("sign-in")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  function resetFeedback() {
    setMessage(null)
    setError(null)
  }

  function handleTabChange(value: string) {
    setTab(value as AuthTab)
    resetFeedback()
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    resetFeedback()
    setBusy(true)
    try {
      const result =
        tab === "sign-in"
          ? await signIn(email.trim(), password)
          : await signUp(email.trim(), password)
      if (result) {
        if (result.startsWith("Check your email")) {
          setMessage(result)
        } else {
          setError(result)
        }
        return
      }
      if (tab === "sign-in") {
        onOpenChange(false)
        setPassword("")
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange}>
      <DialogHeader
        title={tab === "sign-in" ? "Sign in" : "Create account"}
        subtitle="Sync study progress across your devices."
        onOpenChange={onOpenChange}
      />
      <VStack gap={4} align="stretch" className="px-1 pb-2">
        <TabList value={tab} onChange={handleTabChange} aria-label="Account">
          <Tab value="sign-in" label="Sign in" />
          <Tab value="sign-up" label="Create account" />
        </TabList>
        <form onSubmit={handleSubmit}>
          <VStack gap={3} align="stretch">
            <TextInput
              type="email"
              label="Email"
              value={email}
              onChange={setEmail}
              autoComplete="email"
              isRequired
            />
            <TextInput
              type="password"
              label="Password"
              value={password}
              onChange={setPassword}
              autoComplete={
                tab === "sign-in" ? "current-password" : "new-password"
              }
              isRequired
            />
            {error && (
              <Text as="p" display="block" className="text-red-600 dark:text-red-400">
                {error}
              </Text>
            )}
            {message && (
              <Text as="p" display="block" color="secondary">
                {message}
              </Text>
            )}
            <Button
              label={tab === "sign-in" ? "Sign in" : "Create account"}
              variant="primary"
              type="submit"
              isLoading={busy}
            />
          </VStack>
        </form>
      </VStack>
    </Dialog>
  )
}