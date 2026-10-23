
import {
  ArrowUpRight,
  Users,
  Gauge,
  Clock,
  Repeat,
} from "lucide-react"

import {
  Card,
  CardContent,
} from "@workspace/ui/components/card"

import { PREVIOUS_COLOR, previousOf } from "../chart-compare"
import { Progress } from "@workspace/ui/components/progress"
import { formatUSD } from "../bookings/bookings-data"
import { compactUSD, getReportNumbers } from "./reports-data"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts"

// -----------------------------------------------------------------------------
// Chart Data
// -----------------------------------------------------------------------------

const revenueSeries = [
  { month: "Jan", value: 32 },
  { month: "Feb", value: 42 },
  { month: "Mar", value: 36 },
  { month: "Apr", value: 55 },
  { month: "May", value: 48 },
  { month: "Jun", value: 62 },
  { month: "Jul", value: 58 },
  { month: "Aug", value: 76 },
  { month: "Sep", value: 68 },
  { month: "Oct", value: 88 },
]

const bookingsSeries = [
  { day: "Mon", bookings: 18 },
  { day: "Tue", bookings: 25 },
  { day: "Wed", bookings: 20 },
  { day: "Thu", bookings: 32 },
  { day: "Fri", bookings: 28 },
  { day: "Sat", bookings: 38 },
  { day: "Sun", bookings: 45 },
]

// Same series plus a "last month" value derived from the change % shown on each card
const revenueData = revenueSeries.map((p, i) => ({
  ...p,
  previous: previousOf(p.value, 18.6, i),
}))
const bookingsData = bookingsSeries.map((p, i) => ({
  ...p,
  previous: previousOf(p.bookings, 9.4, i),
}))

function CompareLegend({ color }: { color: string }) {
  return (
    <p className="flex items-center gap-3 text-[10px] text-muted-foreground">
      <span className="flex items-center gap-1">
        <span className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
        This month
      </span>
      <span className="flex items-center gap-1">
        <span className="size-1.5 rounded-full bg-muted-foreground/50" />
        Last month
      </span>
    </p>
  )
}

// -----------------------------------------------------------------------------
// Inner Metric Card
// -----------------------------------------------------------------------------

function PipelineMetric({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string
  icon: React.ElementType
}) {
  return (
    <Card className="border-0 bg-muted/0 shadow-none">
      <CardContent>
        <div className="flex items-center justify-between gap-1">
          <p className="text-[11px] font-medium text-muted-foreground">
            {label}
          </p>
          <Icon className="size-4 text-muted-foreground" />
        </div>
        <p className="mt-1 text-lg font-bold text-foreground">
          {value}
        </p>
      </CardContent>
    </Card>
  )
}

// -----------------------------------------------------------------------------
// Metrics Grid
// -----------------------------------------------------------------------------

export function MetricsGrid() {
  const n = getReportNumbers()

  return (
    <>
      {/* Card 1: Revenue */}
      <Card className="flex flex-col justify-between">
        <CardContent className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">
                Total Revenue
              </p>

              <div className="flex items-center gap-0.5 rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                <ArrowUpRight className="size-3.5" />
                18.6%
              </div>
            </div>

            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">
                {compactUSD(n.revenue)}
              </p>
            </div>

            {/* Revenue Area Chart */}
            <div className="my-3 h-14 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={revenueData}
                  margin={{ top: 3, right: 0, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="revenueGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" hide />
                  <Tooltip
                    cursor={false}
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--popover-foreground)",
                      fontSize: "12px",
                    }}
                    formatter={(value, name) => [
                      `$${value}K`,
                      name === "previous" ? "Last month" : "This month",
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="previous"
                    stroke={PREVIOUS_COLOR}
                    strokeWidth={1.5}
                    strokeDasharray="4 3"
                    fill="none"
                    dot={false}
                    activeDot={{ r: 3, strokeWidth: 0 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="var(--chart-2)"
                    strokeWidth={2}
                    fill="url(#revenueGradient)"
                    dot={false}
                    activeDot={{ r: 3, strokeWidth: 0 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <CompareLegend color="var(--chart-2)" />
          </div>

          <div className="space-y-1.5 border-t pt-3 text-xs">
            <div className="flex justify-between text-muted-foreground">
              <span>Monthly target</span>
              <span className="font-medium text-foreground">
                {n.monthTargetPct}% of $20K
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Still to collect</span>
              <span className="font-medium text-foreground">{formatUSD(n.toCollect)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Card 2: Bookings Completed */}
      <Card className="flex flex-col justify-between md:row-span-2">
        <CardContent className="flex h-full flex-col justify-between">
          <div className="flex flex-1 flex-col">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">
                Bookings Completed
              </p>

              <div className="flex items-center gap-0.5 rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                <ArrowUpRight className="size-3.5" />
                9.4%
              </div>
            </div>

            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">{n.completed}</p>
            </div>

            {/* Deals Bar Chart */}
            <div className="my-3 min-h-40 w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={bookingsData}
                  barCategoryGap="20%"
                  margin={{ top: 2, right: 0, left: 0, bottom: 0 }}
                >
                  <XAxis dataKey="day" hide />
                  <Tooltip
                    cursor={false}
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--popover-foreground)",
                      fontSize: "12px",
                    }}
                    formatter={(value, name) => [
                      value,
                      name === "previous" ? "Last month" : "This month",
                    ]}
                  />
                  <Bar
                    dataKey="previous"
                    fill={PREVIOUS_COLOR}
                    fillOpacity={0.35}
                    barSize={16}
                    radius={[3, 3, 3, 3]}
                  />
                  <Bar
                    dataKey="bookings"
                    fill="var(--chart-1)"
                    barSize={16}
                    radius={[3, 3, 3, 3]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <CompareLegend color="var(--chart-1)" />
          </div>

          <div className="space-y-1.5 border-t pt-3 text-xs">
            <div className="flex justify-between text-muted-foreground">
              <span>Weekly average</span>
              <span className="font-medium text-foreground">{n.perWeek} bookings</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Completion rate</span>
              <span className="font-medium text-foreground">{n.completionRate}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Card 3: Car Status */}
      <Card className="flex flex-col justify-between">
        <CardContent className="flex h-full flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">

              <h3 className="font-semibold text-foreground">
                Car Status
              </h3>
            </div>

            {/* Pipeline Distribution */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  Cars by Status
                </span>
                <span className="text-xs text-muted-foreground">
                  All cars
                </span>
              </div>

              <div className="flex w-full gap-1">
                <Progress
                  value={100}
                  style={{ flex: n.share.rented }}
                  className="h-3 flex-[40] rounded-full bg-transparent [&_[data-slot=progress-indicator]]:!h-full [&_[data-slot=progress-indicator]]:!rounded-full [&_[data-slot=progress-indicator]]:!bg-emerald-500"
                />
                <Progress
                  value={100}
                  style={{ flex: n.share.available }}
                  className="h-3 flex-[25] rounded-full bg-transparent [&_[data-slot=progress-indicator]]:!h-full [&_[data-slot=progress-indicator]]:!rounded-full [&_[data-slot=progress-indicator]]:!bg-blue-500"
                />
                <Progress
                  value={100}
                  style={{ flex: n.share.reserved }}
                  className="h-3 flex-[20] rounded-full bg-transparent [&_[data-slot=progress-indicator]]:!h-full [&_[data-slot=progress-indicator]]:!rounded-full [&_[data-slot=progress-indicator]]:!bg-amber-500"
                />
                <Progress
                  value={100}
                  style={{ flex: n.share.unavailable }}
                  className="h-3 flex-[15] rounded-full bg-transparent [&_[data-slot=progress-indicator]]:!h-full [&_[data-slot=progress-indicator]]:!rounded-full [&_[data-slot=progress-indicator]]:!bg-violet-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  Rented {n.share.rented}%
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-2 rounded-full bg-blue-500" />
                  Available {n.share.available}%
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-2 rounded-full bg-amber-500" />
                  Reserved {n.share.reserved}%
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-2 rounded-full bg-violet-500" />
                  Cleaning and repair {n.share.unavailable}%
                </span>
              </div>
            </div>

          </div>

          {/* Inner Metric Cards */}
          <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
            <PipelineMetric
              label="Total Customers"
              value={String(n.customers)}
              icon={Users}
            />
            <PipelineMetric
              label="Cars in Use"
              value={`${n.inUse}%`}
              icon={Gauge}
            />
            <PipelineMetric
              label="On-time Returns"
              value={`${n.onTime}%`}
              icon={Clock}
            />
            <PipelineMetric
              label="Repeat Rate"
              value={`${n.repeat}%`}
              icon={Repeat}
            />
          </div>
        </CardContent>
      </Card>
    </>
  )
}
