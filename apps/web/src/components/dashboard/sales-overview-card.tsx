"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts"

import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardHeader } from "@workspace/ui/components/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

// ---------------------------------------------------------------------------
// Data per range
// ---------------------------------------------------------------------------

type ChartPoint = {
  month: string
  revenue: number
  previousRevenue: number
}

const dataByRange: Record<Range, ChartPoint[]> = {
  Weekly: [
    { month: "Mon", revenue: 3200, previousRevenue: 2800 },
    { month: "Tue", revenue: 4100, previousRevenue: 3500 },
    { month: "Wed", revenue: 3800, previousRevenue: 4200 },
    { month: "Thu", revenue: 5200, previousRevenue: 4500 },
    { month: "Fri", revenue: 4600, previousRevenue: 4000 },
    { month: "Sat", revenue: 2100, previousRevenue: 2600 },
    { month: "Sun", revenue: 1800, previousRevenue: 1500 },
  ],
  Monthly: [
    { month: "Jan", revenue: 18400, previousRevenue: 16800 },
    { month: "Feb", revenue: 22100, previousRevenue: 20400 },
    { month: "Mar", revenue: 19800, previousRevenue: 21200 },
    { month: "Apr", revenue: 27300, previousRevenue: 24600 },
    { month: "May", revenue: 24600, previousRevenue: 25800 },
    { month: "Jun", revenue: 31200, previousRevenue: 28700 },
    { month: "Jul", revenue: 28500, previousRevenue: 30100 },
    { month: "Aug", revenue: 33900, previousRevenue: 30930 },
  ],
  Yearly: [
    { month: "2022", revenue: 214000, previousRevenue: 198000 },
    { month: "2023", revenue: 268000, previousRevenue: 249000 },
    { month: "2024", revenue: 312000, previousRevenue: 296000 },
    { month: "2025", revenue: 358000, previousRevenue: 341000 },
    { month: "2026", revenue: 421000, previousRevenue: 397000 },
  ],
}

const rateByRange: Record<Range, { change: string; comparePeriod: string }> = {
  Weekly: { change: "+4.8%", comparePeriod: "last week" },
  Monthly: { change: "+9.6%", comparePeriod: "last month" },
  Yearly: { change: "+17.6%", comparePeriod: "last year" },
}

const ranges = ["Weekly", "Monthly", "Yearly"] as const
type Range = (typeof ranges)[number]

// ---------------------------------------------------------------------------
// Custom tooltip
// ---------------------------------------------------------------------------

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { dataKey: string; value: number }[]
  label?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg bg-foreground px-3 py-2 text-background shadow-lg">
      <p className="text-xs text-background/70">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-sm font-semibold">
          {entry.dataKey === "revenue" ? "This period" : "Previous period"}: $
          {entry.value.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

function formatTotal(value: number) {
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`
  return `$${value}`
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function SalesOverviewCard() {
  const [range, setRange] = React.useState<Range>("Monthly")

  const data = dataByRange[range]
  const rate = rateByRange[range]
  const total = data[data.length - 1].revenue

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Revenue Overview</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-2xl font-semibold tracking-tight">
              {formatTotal(total)}
            </p>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {rate.change} vs. {rate.comparePeriod}
            </span>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" size="sm" className="gap-1.5" />}
          >
            {range}
            <ChevronDownIcon className="size-3.5 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {ranges.map((r) => (
              <DropdownMenuItem key={r} onClick={() => setRange(r)}>
                {r}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <div className="min-h-[220px] flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--primary)"
                    stopOpacity={0.25}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--primary)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="var(--border)"
              />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                dy={8}
              />

              <Tooltip
                content={<ChartTooltip />}
                cursor={{ stroke: "var(--border)", strokeDasharray: "4 4" }}
              />

              <Area
                type="monotone"
                dataKey="previousRevenue"
                stroke="var(--chart-2)"
                strokeWidth={2}
                strokeDasharray="5 4"
                fill="none"
                activeDot={{ r: 3, strokeWidth: 2 }}
              />

              <Area
                type="monotone"
                dataKey="revenue"
                stroke="var(--primary)"
                strokeWidth={2}
                fill="url(#revenueFill)"
                activeDot={{ r: 4, strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex justify-center gap-5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" />
            This{" "}
            {range === "Weekly"
              ? "week"
              : range === "Monthly"
                ? "month"
                : "year"}
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-[var(--chart-2)]" />
            Previous{" "}
            {range === "Weekly"
              ? "week"
              : range === "Monthly"
                ? "month"
                : "year"}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
