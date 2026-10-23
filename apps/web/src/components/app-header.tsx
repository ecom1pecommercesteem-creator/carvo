"use client"

import { useEffect, useState } from "react"
import { useLocation } from "@tanstack/react-router"
import { CalendarDaysIcon } from "lucide-react"

import { SidebarTrigger } from "@workspace/ui/components/sidebar"

import { navigation } from "@/config/navigation"

import { HeaderNotifications } from "@/components/header-notifications"
import { HeaderCreate } from "@/components/header-create"
import { HeaderSearch } from "@/components/header-search"

type NavEntry = { title: string; url: string; items?: readonly NavEntry[] }

// Longest matching nav url wins, so /leads/pipeline beats /leads.
function getPageTitle(pathname: string) {
  let title = "Dashboard"
  let matched = 0

  const visit = (item: NavEntry, parent?: NavEntry) => {
    const isMatch =
      pathname === item.url || pathname.startsWith(`${item.url}/`)

    if (isMatch && item.url.length > matched) {
      matched = item.url.length
      title =
        parent && parent.url !== item.url
          ? `${parent.title} · ${item.title}`
          : item.title
    }

    item.items?.forEach((child) => visit(child, item))
  }

  navigation.forEach((group) => group.items.forEach((item) => visit(item)))

  return title
}

export function AppHeader() {
  const pathname = useLocation({ select: (l) => l.pathname })

  // Set on the client so server and browser never disagree about the date
  const [today, setToday] = useState("")
  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
    )
  }, [])
  return (
    <header className="flex h-14 shrink-0 items-center border-b bg-background/80 backdrop-blur">
      <div className="flex w-full items-center gap-3 px-4">
        {/* Sidebar */}
        <SidebarTrigger className="size-8 shrink-0" />

        {/* Divider */}
        <div className="h-5 w-px bg-border" />

        {/* Page title */}
        <div className="flex min-w-0 items-center">
          <span className="truncate text-sm font-medium">
            {getPageTitle(pathname)}
          </span>
        </div>

        {/* Right actions */}
        <div className="ml-auto flex items-center gap-2">
          {today && (
            <span className="mr-1 hidden items-center gap-1.5 rounded-md border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground lg:inline-flex">
              <CalendarDaysIcon className="size-3.5" />
              {today}
            </span>
          )}

          {/* Search */}
          <HeaderSearch />

          {/* Notifications */}
          <HeaderNotifications />
          <HeaderCreate />
        </div>
      </div>
    </header>
  )
}