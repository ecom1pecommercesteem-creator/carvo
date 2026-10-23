
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { Area, AreaChart, ResponsiveContainer } from "recharts"

import { Card, CardContent } from "@workspace/ui/components/card"
import { PREVIOUS_COLOR, previousOf } from "../chart-compare"
import { getReportNumbers } from "./reports-data"

// -----------------------------------------------------------------------------
// KPI Data
// -----------------------------------------------------------------------------

const KPI_DATA = [
  {
    id: "new-bookings",
    label: "New Bookings",
    change: 12.4,
    colorHex: "var(--chart-1)",
    invert: false,
    spark: [42, 38, 45, 51, 48, 56, 53, 61, 58, 67, 72, 78],
  },
  {
    id: "overdue",
    label: "Overdue Returns",
    change: -6.1,
    colorHex: "var(--chart-3)",
    invert: true,
    spark: [38, 35, 42, 32, 36, 30, 34, 28, 26, 24, 20, 18],
  },
  {
    id: "rental-length",
    label: "Avg. Rental Length",
    change: -3.5,
    colorHex: "var(--chart-4)",
    invert: true,
    spark: [68, 74, 71, 82, 79, 88, 94, 91, 103, 108, 116, 124],
  },
   {
    id: "pickups",
    label: "Pickups Completed",
    change: 8.2,
    colorHex: "var(--chart-2)",
    invert: false,
    spark: [30, 25, 35, 32, 40, 36, 48, 42, 53, 49, 58, 65],
  },
]

// -----------------------------------------------------------------------------
// Recharts Sparkline
// -----------------------------------------------------------------------------

function RechartsSparkline({
  id,
  values,
  colorHex,
  change,
}: {
  id: string
  values: number[]
  colorHex: string
  change: number
}) {
  if (values.length < 2) return null

  const chartData = values.map((val, idx) => ({
    index: idx,
    value: val,
    previous: previousOf(val, change, idx),
  }))

  const gradientId = `kpi-gradient-${id}`

  return (
    <div className="h-14 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={colorHex}
                stopOpacity={0.2}
              />
              <stop
                offset="100%"
                stopColor={colorHex}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <Area
            type="monotone"
            dataKey="previous"
            stroke={PREVIOUS_COLOR}
            strokeWidth={1.4}
            strokeDasharray="4 3"
            fill="none"
            isAnimationActive={false}
            dot={false}
            activeDot={false}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={colorHex}
            strokeWidth={1.8}
            fill={`url(#${gradientId})`}
            isAnimationActive={false}
            dot={false}
            activeDot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

// -----------------------------------------------------------------------------
// Trend Badge
// -----------------------------------------------------------------------------

function TrendBadge({
  change,
}: {
  change: number
}) {
  const isUp = change > 0
  const isFlat = change === 0

  const color = isFlat
    ? "bg-muted text-muted-foreground"
    : isUp
      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
      : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400"

  const Arrow = isUp ? ArrowUpRight : ArrowDownRight

  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-md px-2 py-1 text-xs font-medium ${color}`}
    >
      {!isFlat && <Arrow className="size-3.5" />}
      {Math.abs(change)}%
    </span>
  )
}

// -----------------------------------------------------------------------------
// KPI Cards
// -----------------------------------------------------------------------------

export function KpiCards() {
  const n = getReportNumbers()
  const values = [
    String(n.reserved),
    String(n.overdue),
    `${n.avgDays.toFixed(1)} days`,
    String(n.started),
  ]

  return (
    <>
      {KPI_DATA.map((kpi, i) => {
        return (
          <Card
            key={kpi.id}
          >
            <CardContent>
              {/* Label and Trend */}
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">
                  {kpi.label}
                </p>

                <TrendBadge change={kpi.change} />
              </div>

              {/* KPI Value */}
              <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                {values[i]}
              </p>

              {/* Recharts Sparkline */}
              <div className="mt-auto pt-1">
                <RechartsSparkline
                  id={kpi.id}
                  values={kpi.spark}
                  colorHex={kpi.colorHex}
                  change={kpi.change}
                />
                <p className="mt-1 flex items-center gap-3 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="h-0.5 w-3 rounded" style={{ backgroundColor: kpi.colorHex }} />
                    This month
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 border-t border-dashed border-muted-foreground" />
                    Last month
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </>
  )
}
