"use client"

import Link from "next/link"
import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { listModules } from "@/content/registry"
import type { Module } from "@/lib/types"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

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

  const links = [
    { href: "/csc", label: "Philippine CSE" },
    { href: "/exam", label: "Exam" },
    { href: "/review", label: "Review" },
    { href: "/planner", label: "Planner" },
  ]

  return (
    <nav className="flex flex-col gap-4 p-3" aria-label="Study desk">
      <Link
        href="/"
        onClick={onNavigate}
        className={cn(
          "rounded-sm px-2 py-2 text-sm text-graphite hover:bg-sidebar-accent",
          pathname === "/" && "bg-sidebar-accent text-ink",
        )}
      >
        Desk
      </Link>
      <p className="px-2 text-xs tracking-wide text-brass">Modules</p>
      <ul className="flex flex-col gap-1">
        {modules.map((mod) => (
          <li key={mod.id}>
            <div className="flex items-start gap-2">
              <button
                type="button"
                className="mt-1 text-graphite"
                aria-expanded={isOpen(mod.id)}
                aria-label={`${isOpen(mod.id) ? "Collapse" : "Expand"} ${mod.title}`}
                onClick={() =>
                  setOpen((current) => ({
                    ...current,
                    [mod.id]: !isOpen(mod.id),
                  }))
                }
              >
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform",
                    !isOpen(mod.id) && "-rotate-90",
                  )}
                />
              </button>
              <Link
                href={moduleHref(mod)}
                onClick={onNavigate}
                className={cn(
                  "rounded-sm px-2 py-1 text-sm leading-5 text-ink hover:bg-sidebar-accent",
                  pathname.includes(`/${mod.id}`) &&
                    "bg-sidebar-accent text-brass",
                )}
              >
                {mod.title}
              </Link>
            </div>
            {isOpen(mod.id) && (
              <ul className="mt-2 flex flex-col gap-2 pl-6">
                {mod.topics.map((topic) => {
                  const href = topicHref(mod, topic)
                  return (
                    <li key={topic}>
                      <Link
                        href={href}
                        onClick={onNavigate}
                        className={cn(
                          "block rounded-sm border-l-2 border-transparent px-2 py-1 text-sm text-graphite hover:border-brass/40 hover:text-ink",
                          pathname === href && "border-brass text-ink",
                        )}
                      >
                        {topic}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <Separator />
      <p className="px-2 text-xs tracking-wide text-brass">Sitting</p>
      <ul className="flex flex-col gap-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className={cn(
                "block rounded-sm px-2 py-2 text-sm text-graphite hover:bg-sidebar-accent hover:text-ink",
                pathname === link.href && "bg-sidebar-accent text-ink",
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
