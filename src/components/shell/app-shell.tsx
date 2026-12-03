"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { PanelLeft } from "lucide-react"
import { SidebarNav } from "@/components/shell/sidebar"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useTheme } from "@/app/providers"
import { cn } from "@/lib/utils"

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()
  const [wide, setWide] = useState(true)
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <div className="flex min-h-full text-ink">
      <aside
        className={cn(
          "hidden shrink-0 border-line bg-sidebar md:block",
          wide ? "w-64 border-r" : "w-0 overflow-hidden border-0",
        )}
      >
        <div className="border-b border-line px-4 py-4">
          <p className="font-serif text-lg leading-6 text-ink">Study desk</p>
          <p className="mt-1 text-xs tracking-wide text-brass">
            Supervisory practice
          </p>
        </div>
        <SidebarNav pathname={pathname} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b-2 border-brass/50 bg-paper px-4">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="hidden md:inline-flex"
              aria-label={wide ? "Collapse sidebar" : "Expand sidebar"}
              onClick={() => setWide((value) => !value)}
            >
              <PanelLeft />
            </Button>
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open sidebar"
                  />
                }
              >
                <PanelLeft />
              </SheetTrigger>
              <SheetContent side="left" className="bg-sidebar p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Study desk</SheetTitle>
                </SheetHeader>
                <SidebarNav
                  pathname={pathname}
                  onNavigate={() => setSheetOpen(false)}
                />
              </SheetContent>
            </Sheet>
            <p className="font-serif text-base text-ink md:hidden">Study desk</p>
          </div>
          <Button
            type="button"
            variant="outline"
            className="h-8 border-brass/40 px-3 text-xs"
            onClick={toggleTheme}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </Button>
        </header>
        <main className="flex-1 px-4 py-8 md:px-8">{children}</main>
        <footer className="px-4 py-4 text-xs text-graphite md:px-8">
          Personal study tool. Practice items are not official examination questions.
        </footer>
      </div>
    </div>
  )
}
