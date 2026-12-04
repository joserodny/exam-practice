"use client"

import { useState } from "react"
import { listModules } from "@/content/registry"
import type { Module } from "@/lib/types"
import {
  SideNavItem,
  SideNavSection,
} from "@astryxdesign/core/SideNav"

function topicHref(mod: Module, topic: string) {
  const lesson = mod.lessons.find((item) => item.topic === topic)
  if (lesson) return `/learn/${mod.id}/${lesson.id}`
  return `/practice/${mod.id}`
}

function moduleHref(mod: Module) {
  const lesson = [...mod.lessons].sort((a, b) => a.order - b.order)[0]
  if (lesson) return `/learn/${mod.id}/${lesson.id}`
  return `/practice/${mod.id}`
}

const sittingLinks = [
  { href: "/csc", label: "Philippine CSE" },
  { href: "/exam", label: "Exam" },
  { href: "/review", label: "Review" },
  { href: "/planner", label: "Planner" },
] as const

export function SidebarNav({
  pathname,
  onNavigate,
}: {
  pathname: string
  onNavigate?: () => void
}) {
  const modules = listModules()
  const activeModule = modules.find((mod) => pathname.includes(`/${mod.id}`))?.id
  const [open, setOpen] = useState<Record<string, boolean>>({})

  function isOpen(id: string) {
    if (id in open) return open[id]
    return id === activeModule
  }

  const navClick = () => onNavigate?.()

  return (
    <>
      <SideNavItem
        label="Desk"
        href="/"
        isSelected={pathname === "/"}
        onClick={navClick}
      />
      <SideNavSection title="Modules">
        {modules.map((mod) => (
          <SideNavItem
            key={mod.id}
            label={mod.title}
            href={moduleHref(mod)}
            isSelected={pathname.includes(`/${mod.id}`)}
            onClick={navClick}
            collapsible={
              mod.topics.length > 0
                ? {
                    isCollapsed: !isOpen(mod.id),
                    onCollapsedChange: (collapsed) =>
                      setOpen((current) => ({
                        ...current,
                        [mod.id]: !collapsed,
                      })),
                  }
                : false
            }
          >
            {mod.topics.map((topic) => {
              const href = topicHref(mod, topic)
              return (
                <SideNavItem
                  key={topic}
                  label={topic}
                  href={href}
                  isSelected={pathname === href}
                  onClick={navClick}
                  size="sm"
                />
              )
            })}
          </SideNavItem>
        ))}
      </SideNavSection>
      <SideNavSection title="Sitting">
        {sittingLinks.map((link) => (
          <SideNavItem
            key={link.href}
            label={link.label}
            href={link.href}
            isSelected={pathname === link.href}
            onClick={navClick}
          />
        ))}
      </SideNavSection>
    </>
  )
}