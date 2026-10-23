import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  XAxis,
  YAxis,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

import { PREVIOUS_COLOR, previousOf } from "../chart-compare"
import { getBookingsByStatus } from "./reports-data"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@workspace/ui/components/chart"

// -----------------------------------------------------------------------------
// Data
// -----------------------------------------------------------------------------

interface StageData {
  stage: string
  deals: number
  value: number
  valueLabel: string
  previous: number
  fill: string
}

const stageColors: Record<string, string> = {
  Reserved: "#3b82f6",
  Active: "#f59e0b",
  Overdue: "#a855f7",
  Completed: "#10b981",
  Cancelled: "#f43f5e",
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function formatCompactCurrency(value: number) {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`
  }

  if (value >= 10_000) {
    return `$${Math.round(value / 1_000)}K`
  }

  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(1)}K`
  }

  return `$${value}`
}

// -----------------------------------------------------------------------------
// Chart Config
// -----------------------------------------------------------------------------

const chartConfig = {
  value: {
    label: "Booking Value",
  },
} satisfies ChartConfig

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function PipelineStageChart() {
  // Counts and money come from the Bookings page
  const stages: StageData[] = getBookingsByStatus().map((row, i) => ({
    stage: row.status,
    deals: row.count,
    value: row.value,
    valueLabel: formatCompactCurrency(row.value),
    previous: Math.round(previousOf(row.value, [8, -5, 15, 10, -12][i] ?? 0, i)),
    fill: stageColors[row.status] ?? "#94a3b8",
  }))

  const open = stages.filter(
    (stage) =>
      stage.stage !== "Completed" &&
      stage.stage !== "Cancelled",
  )

  const openDeals = open.reduce(
    (sum, stage) => sum + stage.deals,
    0,
  )

  const openValue = open.reduce(
    (sum, stage) => sum + stage.value,
    0,
  )

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Bookings by Status</CardTitle>

        <CardDescription>
          Current booking distribution
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Summary */}
        <div className="flex items-end justify-between border-b pb-4">
          <div>
            <p className="text-2xl font-semibold tracking-tight">
              {formatCompactCurrency(openValue)}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Open booking value
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold">
              {openDeals}
            </p>

            <p className="text-xs text-muted-foreground">
              Open bookings
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-primary" />
            This month
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-muted-foreground/50" />
            Last month
          </span>
        </div>

        {/* Chart */}
        <ChartContainer
          config={chartConfig}
          className="h-[320px] w-full"
        >
          <BarChart
            data={stages}
            margin={{
              top: 24,
              right: 8,
              left: 8,
              bottom: 8,
            }}
            barCategoryGap="22%"
            barGap={4}
          >
            <defs>
              {/* Background dot pattern */}
              <pattern
                id="pipeline-dot-grid"
                x="0"
                y="0"
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="2"
                  cy="2"
                  r="1"
                  className="fill-muted-foreground/20"
                />
              </pattern>

              {/* Bar patterns */}
              {stages.map((stage) => {
                const patternId = `pipeline-stripe-${stage.stage
                  .replace(/\s+/g, "-")
                  .toLowerCase()}`

                return (
                  <pattern
                    key={patternId}
                    id={patternId}
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <rect
                      width="8"
                      height="8"
                      fill={stage.fill}
                    />

                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="8"
                      stroke="rgba(255,255,255,0.35)"
                      strokeWidth="2.5"
                    />
                  </pattern>
                )
              })}
            </defs>

            {/* Background */}
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill="url(#pipeline-dot-grid)"
              className="pointer-events-none"
            />

            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              className="stroke-border/50"
            />

            <XAxis
              dataKey="stage"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{ fontSize: 11 }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              width={45}
              tick={{ fontSize: 11 }}
              tickFormatter={(value) =>
                formatCompactCurrency(value)
              }
            />

            <ChartTooltip
              cursor={{
                fill: "var(--muted)",
                opacity: 0.3,
              }}
              content={
                <ChartTooltipContent
                  formatter={(value) =>
                    formatCompactCurrency(Number(value))
                  }
                />
              }
            />

            <Bar
              dataKey="previous"
              name="Last month"
              fill={PREVIOUS_COLOR}
              fillOpacity={0.35}
              radius={[6, 6, 0, 0]}
              barSize={26}
            />

            <Bar
              dataKey="value"
              name="This month"
              radius={[6, 6, 0, 0]}
              barSize={26}
            >
              {stages.map((stage) => {
                const patternId = `pipeline-stripe-${stage.stage
                  .replace(/\s+/g, "-")
                  .toLowerCase()}`

                return (
                  <Cell
                    key={stage.stage}
                    fill={`url(#${patternId})`}
                  />
                )
              })}

              <LabelList
                dataKey="valueLabel"
                position="top"
                offset={8}
                className="fill-foreground text-[11px] font-semibold"
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}