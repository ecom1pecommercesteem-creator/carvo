"use client"

import * as React from "react"
import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/components/button"
import { Badge } from "@workspace/ui/components/badge"
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card"
import {
  bookings as allBookings,
  formatUSD,
  statusStyles as bookingStatusStyles,
} from "../bookings/bookings-data"
import { formatK, getDashboardNumbers } from "./dashboard-stats"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const periods = ["This Week", "This Month", "This Quarter"] as const
type Period = (typeof periods)[number]


// ---------------------------------------------------------------------------
// Radial progress ring (pure SVG, no chart lib needed)
// ---------------------------------------------------------------------------

function QuotaRing({ percent }: { percent: number }) {
  const size = 96
  const stroke = 8
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percent / 100) * circumference

  return (
    <div className="relative flex size-24 shrink-0 items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--foreground)"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-lg font-semibold">{percent}%</span>
        <span className="text-[10px] text-muted-foreground">in use</span>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Component — fleet utilization ring + stats, recent bookings below
// ---------------------------------------------------------------------------

export function PipelinePulseCard() {
  const [period, setPeriod] = React.useState<Period>("This Quarter")

  // Worked out from the Cars, Bookings and Leads pages
  const n = getDashboardNumbers()
  const utilization = n.inUsePercent
  const stats = [
    { label: "Revenue", value: formatK(n.revenue), change: "+11.8%", trend: "up" as const },
    { label: "Enquiries Booked", value: `${n.bookedRate}%`, change: "+2.4 pts", trend: "up" as const },
    { label: "Avg. Rental Length", value: `${n.avgDays.toFixed(1)} days`, change: "-6.1%", trend: "down" as const },
  ]
  const recentBookings = allBookings
    .filter((b) => b.status !== "Cancelled")
    .sort((a, b) => Date.parse(b.pickupDate) - Date.parse(a.pickupDate))
    .slice(0, 3)
    .map((b) => ({
      id: b.id,
      name: b.car,
      customer: b.customer,
      value: formatUSD(b.total),
      status: b.status,
      statusClass: bookingStatusStyles[b.status],
    }))

  return (
    <Card className="w-full">
      <CardContent>
        {/* Header row */}
        <div className="flex items-center justify-between">
          <p className="text-base font-semibold">Cars Overview</p>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-xs font-medium"
                />
              }
            >
              {period}
              <ChevronDownIcon className="size-3.5 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {periods.map((p) => (
                <DropdownMenuItem key={p} onClick={() => setPeriod(p)}>
                  {p}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Split layout: quota ring (left) + stat list (right) */}
        <div className="mt-5 flex items-center gap-6">
          <QuotaRing percent={utilization} />

          <div className="flex flex-1 flex-col gap-3 border-l pl-6">
            {stats.map((stat) => {
              const isUp = stat.trend === "up"
              return (
                <div
                  key={stat.label}
                  className="flex items-center justify-between"
                >
                  <p className="text-xs text-muted-foreground">
                    {stat.label}
                  </p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{stat.value}</p>
                    <span
                      className={cn(
                        "flex items-center gap-0.5 text-xs font-medium",
                        isUp
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400"
                      )}
                    >
                      {isUp ? (
                        <ArrowUpRightIcon className="size-3" />
                      ) : (
                        <ArrowDownRightIcon className="size-3" />
                      )}
                      {stat.change}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-5 border-t" />

        {/* Deals table-style list instead of a status timeline */}
        <div className="mt-4 bg-muted/50 p-3 rounded-lg">
          <p className="text-base font-semibold">Recent Bookings</p>

          <div className="mt-3 space-y-1 mb-2">
            {recentBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-center justify-between rounded-md px-2 py-1 -mx-2 hover:bg-background"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{booking.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {booking.customer}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-sm font-semibold">{booking.value}</span>
                  <Badge
                    variant="outline"
                    className={cn(
                      "w-20 justify-center rounded-md px-2 py-0.5 text-xs font-medium",
                      booking.statusClass
                    )}
                  >
                    {booking.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
      {/* Footer actions */}
      <CardFooter className="gap-2 border-t">
        <Button variant="outline" className="flex-1">
          Export CSV
        </Button>
        <Button className="flex-1">Open Bookings</Button>
      </CardFooter>
    </Card>
  )
}