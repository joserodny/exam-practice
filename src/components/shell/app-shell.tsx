"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { PanelLeft } from "lucide-react"
import { AppShell as AstryxAppShell } from "@astryxdesign/core/AppShell"
import { TopNav } from "@astryxdesign/core/TopNav"
import {
  SideNav,
  SideNavHeading,
} from "@astryxdesign/core/SideNav"
import { Button } from "@astryxdesign/core/Button"
import { IconButton } from "@astryxdesign/core/IconButton"
import { Text } from "@astryxdesign/core/Text"
import { VStack } from "@astryxdesign/core/VStack"
import { HStack } from "@astryxdesign/core/HStack"
import { SidebarNav } from "@/components/shell/sidebar"
import { AuthDialog } from "@/components/shell/auth-dialog"
import { useTheme } from "@/app/providers"
import { useAuth } from "@/lib/auth"

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()
  const { user, configured, syncing, syncError, signOut } = useAuth()
  const [wide, setWide] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <AstryxAppShell
      height="auto"
      variant="wash"
      contentPadding={4}
      sideNav={
        <SideNav
          aria-label="Study desk"
          collapsible={{
            isCollapsed: !wide,
            onCollapsedChange: (collapsed) => setWide(!collapsed),
            hasButton: false,
          }}
          header={
            <SideNavHeading
              heading="Study desk"
              subheading="Supervisory practice"
              headingHref="/"
            />
          }
        >
          <SidebarNav pathname={pathname} />
        </SideNav>
      }
      topNav={
        <TopNav
          startContent={
            <div className="hidden md:block">
              <IconButton
                label={wide ? "Collapse sidebar" : "Expand sidebar"}
                icon={<PanelLeft />}
                variant="ghost"
                onClick={() => setWide((value) => !value)}
              />
            </div>
          }
          endContent={
            <HStack gap={2} align="center">
              {mounted && configured && (
                <>
                  {user ? (
                    <>
                      <Text as="span" type="supporting" color="secondary" display="inline" className="hidden sm:inline">
                        {syncError ? "Sync issue" : syncing ? "Syncing…" : "Synced"}
                      </Text>
                      <Text
                        as="span"
                        type="supporting"
                        color="secondary"
                        display="inline"
                        className="hidden md:inline"
                      >
                        {user.email ?? "Signed in"}
                      </Text>
                      <Button
                        label="Sign out"
                        variant="ghost"
                        size="sm"
                        className="min-h-11 px-2 sm:px-3"
                        onClick={() => void signOut()}
                      />
                    </>
                  ) : (
                    <Button
                      label="Sign in"
                      variant="secondary"
                      size="sm"
                      onClick={() => setAuthOpen(true)}
                    />
                  )}
                </>
              )}
              <Button
                label={mounted && theme === "dark" ? "Light" : "Dark"}
                variant="secondary"
                size="sm"
                className="min-h-11 px-2 sm:px-3"
                onClick={toggleTheme}
              />
            </HStack>
          }
        />
      }
    >
      <AuthDialog isOpen={authOpen} onOpenChange={setAuthOpen} />
      <VStack gap={8} align="stretch">
        <div className="px-0 py-4 md:px-4">{children}</div>
        <Text as="p" type="supporting" color="secondary" display="block">
          Personal study tool. Practice items are not official examination questions.
        </Text>
      </VStack>
    </AstryxAppShell>
  )
}
