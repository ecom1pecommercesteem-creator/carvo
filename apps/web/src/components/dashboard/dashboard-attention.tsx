"use client"

import { Link } from "@tanstack/react-router"
import { ChevronRightIcon } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"

import { bookings, getBookingStats } from "../bookings/bookings-data"
import { fleet } from "../fleet/fleet-data"
import { leads } from "../leads/leads-data"

// One-line "what needs me today" strip, taken from the Bookings, Cars and Leads pages.
export function DashboardAttention() {
  const stats = getBookingStats(bookings)

  const items = [
    {
      label: "Overdue returns",
      count: stats.overdue,
      to: "/bookings",
      dot: "bg-red-500",
    },
    {
      label: "Pickups today",
      count: stats.pickupsToday,
      to: "/bookings",
      dot: "bg-blue-500",
    },
    {
      label: "Cars in the workshop",
      count: fleet.filter((car) => car.status === "Maintenance").length,
      to: "/cars",
      dot: "bg-amber-500",
    },
    {
      label: "New leads to call",
      count: leads.filter((lead) => lead.status === "New").length,
      to: "/leads",
      dot: "bg-violet-500",
    },
  ] as const

  return (
    <div className="grid grid-cols-2 divide-x divide-y rounded-xl border bg-card shadow-xs lg:grid-cols-4 lg:divide-y-0">
      {items.map((item) => (
        <Link
          key={item.label}
          to={item.to}
          className="group flex items-center gap-3 px-4 py-3 transition-colors first:rounded-l-xl last:rounded-r-xl hover:bg-muted/50"
        >
          <span
            className={cn(
              "size-2 shrink-0 rounded-full",
              item.count > 0 ? item.dot : "bg-muted-foreground/30"
            )}
          />

          <div className="min-w-0 flex-1">
            <p className="text-xl leading-none font-semibold tabular-nums">
              {item.count}
            </p>
            <p className="mt-1 text-xs leading-tight text-muted-foreground sm:truncate">
              {item.label}
            </p>
          </div>

          <ChevronRightIcon className="hidden size-4 shrink-0 sm:block text-muted-foreground/60 transition-transform group-hover:translate-x-0.5" />
        </Link>
      ))}
    </div>
  )
}
