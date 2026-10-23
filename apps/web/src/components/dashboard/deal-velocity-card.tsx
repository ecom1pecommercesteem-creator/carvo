"use client"

import * as React from "react"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts"

import { PREVIOUS_COLOR, previousOf } from "../chart-compare"
import {
  Card,
  CardContent,
  CardHeader,
} from "@workspace/ui/components/card"
import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"

// ---------------------------------------------------------------------------
// Colors — single source of truth, legend dots pull from the same values as bars
// ---------------------------------------------------------------------------

// const categoryColors = {
//   economy: "#7dd3fc",
//   suv: "#38bdf8",
//   luxury: "#0284c7",
// } as const

const categoryColors = {
  economy: "color-mix(in srgb, var(--primary) 35%, transparent)",
  suv: "color-mix(in srgb, var(--primary) 65%, transparent)",
  luxury: "var(--primary)",
} as const

const legend = [
  { key: "economy", label: "Economy" },
  { key: "suv", label: "SUV" },
  { key: "luxury", label: "Luxury" },
] as const

// ---------------------------------------------------------------------------
// Data per range
// ---------------------------------------------------------------------------

type ChartPoint = {
  label: string
  economy: number
  suv: number
  luxury: number
}

const dataByRange: Record<Range, ChartPoint[]> = {
  week: [
  { label: "Mon", economy: 6, suv: 3, luxury: 2 },
  { label: "Tue", economy: 2, suv: 5, luxury: 1 },
  { label: "Wed", economy: 7, suv: 2, luxury: 4 },
  { label: "Thu", economy: 4, suv: 6, luxury: 2 },
  { label: "Fri", economy: 8, suv: 3, luxury: 5 },
  { label: "Sat", economy: 3, suv: 1, luxury: 2 },
  { label: "Sun", economy: 5, suv: 2, luxury: 1 },
],
  month: [
    { label: "Jan", economy: 8, suv: 5, luxury: 3 },
    { label: "Feb", economy: 10, suv: 6, luxury: 4 },
    { label: "Mar", economy: 9, suv: 7, luxury: 4 },
    { label: "Apr", economy: 13, suv: 8, luxury: 5 },
    { label: "May", economy: 11, suv: 9, luxury: 6 },
    { label: "Jun", economy: 12, suv: 8, luxury: 5 },
    { label: "Jul", economy: 15, suv: 10, luxury: 6 },
    { label: "Aug", economy: 18, suv: 12, luxury: 9 },
    { label: "Sep", economy: 14, suv: 16, luxury: 11 },
    { label: "Oct", economy: 16, suv: 14, luxury: 10 },
    { label: "Nov", economy: 19, suv: 15, luxury: 12 },
    { label: "Dec", economy: 21, suv: 17, luxury: 13 },
  ],
  year: [
    { label: "2021", economy: 62, suv: 40, luxury: 22 },
    { label: "2022", economy: 78, suv: 52, luxury: 31 },
    { label: "2023", economy: 95, suv: 68, luxury: 40 },
    { label: "2024", economy: 121, suv: 84, luxury: 55 },
    { label: "2025", economy: 148, suv: 101, luxury: 67 },
    { label: "2026", economy: 172, suv: 118, luxury: 79 },
  ],
}

const rateByRange: Record<Range, { value: number; change: string }> = {
  week: { value: 68, change: "+4%" },
  month: { value: 76, change: "+12%" },
  year: { value: 81, change: "+9%" },
}

const ranges = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
] as const
type Range = (typeof ranges)[number]["value"]

function CategoryTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { value: number; dataKey: string }[]
  label?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg border bg-popover px-3 py-2 shadow-md">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-xs">
          {entry.dataKey === "previous" ? "last period (total)" : entry.dataKey}:{" "}
          <span className="font-semibold">{Math.round(entry.value)}</span>
        </p>
      ))}
    </div>
  )
}

export function DealVelocityCard() {
  const [range, setRange] = React.useState<Range>("month")

  const rate = rateByRange[range]
  const changePct = parseFloat(rate.change)
  // "Last month" total per tick, derived from the change % shown in the header
  const data = dataByRange[range].map((p, i) => ({
    ...p,
    previous: previousOf(p.economy + p.suv + p.luxury, changePct, i),
  }))
  const total = data.reduce((sum, p) => sum + p.economy + p.suv + p.luxury, 0)

  const compareLabel =
    range === "week" ? "last week" : range === "month" ? "last month" : "last year"

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <p className="text-sm font-semibold">Bookings by Category</p>

        <div className="flex items-center gap-2">
          <Tabs value={range} onValueChange={(v) => setRange(v as Range)}>
            <TabsList className="h-8">
              {ranges.map((r) => (
                <TabsTrigger
                  key={r.value}
                  value={r.value}
                  className="px-2.5 text-xs"
                >
                  {r.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        {/* Value + legend row (horizontal) */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-semibold tracking-tight">
              {total} bookings
            </p>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {rate.change} vs {compareLabel}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-muted-foreground/50" />
              <span className="text-xs capitalize text-muted-foreground">
                {compareLabel}
              </span>
            </div>
            {legend.map((item) => (
              <div key={item.key} className="flex items-center gap-1.5">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: categoryColors[item.key] }}
                />
                <span className="text-xs text-muted-foreground">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stacked bar chart */}
        <div className="mt-3 min-h-44 flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barSize={range === "month" ? 8 : 12} barGap={2} barCategoryGap="25%">
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                interval={0}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
              />
              <Tooltip
                content={<CategoryTooltip />}
                cursor={{ fill: "var(--muted)", opacity: 0.3 }}
              />
              <Bar
                dataKey="previous"
                fill={PREVIOUS_COLOR}
                fillOpacity={0.35}
                radius={[4, 4, 4, 4]}
              />
              <Bar
                dataKey="economy"
                stackId="category"
                fill={categoryColors.economy}
                radius={[0, 0, 4, 4]}
              />
              <Bar
                dataKey="suv"
                stackId="category"
                fill={categoryColors.suv}
              />
              <Bar
                dataKey="luxury"
                stackId="category"
                fill={categoryColors.luxury}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}