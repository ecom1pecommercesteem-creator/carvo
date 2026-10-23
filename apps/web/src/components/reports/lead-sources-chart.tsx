import { Cell, Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@workspace/ui/components/chart"

import { previousOf } from "../chart-compare"
import { leads } from "../leads/leads-data"
import {
  BarChart3,
  Download,
  MoreHorizontal,
  RefreshCw,
  Settings,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"


// -----------------------------------------------------------------------------
// Lead Source Data
// -----------------------------------------------------------------------------

const sourceDefs = [
  { key: "website", label: "Website", color: "var(--chart-1)" },
  { key: "referral", label: "Referral", color: "var(--chart-2)" },
  { key: "walkin", label: "Walk-in", color: "var(--chart-3)" },
  { key: "phone", label: "Phone", color: "var(--chart-4)" },
  { key: "corporate", label: "Corporate", color: "var(--chart-5)" },
] as const

// -----------------------------------------------------------------------------
// Chart Config
// -----------------------------------------------------------------------------

const chartConfig = {
  bookings: {
    label: "Bookings",
  },
  website: {
    label: "Website",
    color: "var(--chart-1)",
  },
  referral: {
    label: "Referral",
    color: "var(--chart-2)",
  },
  walkin: {
    label: "Walk-in",
    color: "var(--chart-3)",
  },
  phone: {
    label: "Phone",
    color: "var(--chart-4)",
  },
  corporate: {
    label: "Corporate",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

type SourceSlice = {
  key: string
  color: string
  bookings: number
}

function SourceDonut({
  data,
  total,
  title,
  muted,
}: {
  data: SourceSlice[]
  total: number
  title: string
  muted?: boolean
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-[170px] w-full">
        <ChartContainer config={chartConfig} className="relative z-10 h-full w-full">
          <PieChart>
            <ChartTooltip
              cursor={false}
              wrapperStyle={{ zIndex: 50 }}
              content={<ChartTooltipContent hideLabel nameKey="key" />}
            />

            <Pie
              data={data}
              dataKey="bookings"
              nameKey="key"
              innerRadius={52}
              outerRadius={76}
              paddingAngle={3}
              strokeWidth={0}
              cornerRadius={5}
            >
              {data.map((source) => (
                <Cell
                  key={source.key}
                  fill={`url(#source-pattern-${source.key})`}
                  fillOpacity={muted ? 0.45 : 1}
                />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>

        <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold leading-none tracking-tight">
              {total}
            </span>
            <span className="mt-1 text-[10px] font-medium text-muted-foreground">
              leads
            </span>
          </div>
        </div>
      </div>

      <p className="text-xs font-medium text-muted-foreground">{title}</p>
    </div>
  )
}

export function LeadSourcesChart() {
  // Counted from the Leads page
  const bookingSources = sourceDefs.map((def) => ({
    ...def,
    bookings: leads.filter((lead) => lead.source === def.label).length,
  }))
  const total = bookingSources.reduce((sum, source) => sum + source.bookings, 0)
  // Last month per source (mock): each source drifted a different amount
  const drift = [12, -8, 20, -15, 6]
  const lastMonth = bookingSources.map((source, i) => ({
    ...source,
    bookings: Math.max(0, Math.round(previousOf(source.bookings, drift[i] ?? 0, i))),
  }))
  const lastTotal = lastMonth.reduce((sum, source) => sum + source.bookings, 0)

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Lead Sources</CardTitle>

          <CardDescription>
            Where your leads come from
          </CardDescription>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-transparent bg-transparent p-0 text-foreground shadow-none transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Lead source actions"
          >
            <MoreHorizontal className="size-4" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-44 p-2">
            <DropdownMenuItem>
              <BarChart3 className="mr-2 size-4" />
              View details
            </DropdownMenuItem>

            <DropdownMenuItem>
              <RefreshCw className="mr-2 size-4" />
              Refresh data
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Download className="mr-2 size-4" />
              Export data
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem>
              <Settings className="mr-2 size-4" />
              Chart settings
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Two donuts: this month and last month */}
        <svg width="0" height="0" className="absolute" aria-hidden>
          <defs>
            {bookingSources.map((source) => (
              <pattern
                key={source.key}
                id={`source-pattern-${source.key}`}
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
              >
                <rect width="8" height="8" fill={source.color} />
                <line
                  x1="0"
                  y1="4"
                  x2="8"
                  y2="4"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="2"
                />
              </pattern>
            ))}
          </defs>
        </svg>

        <div className="grid grid-cols-2 gap-4">
          <SourceDonut data={bookingSources} total={total} title="This month" />
          <SourceDonut
            data={lastMonth}
            total={lastTotal}
            title="Last month"
            muted
          />
        </div>

        {/* Legend */}
        <ul className="grid grid-cols-1 gap-2 border-t pt-4">
          {bookingSources.map((source) => {
            const percentage =
              total > 0
                ? Math.round((source.bookings / total) * 100)
                : 0

            return (
              <li
                key={source.key}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="size-3.5 shrink-0 rounded-sm border border-white/20 shadow-xs"
                    style={{
                      backgroundImage: `
                        repeating-linear-gradient(
                          0deg,
                          ${source.color},
                          ${source.color} 3px,
                          rgba(255,255,255,0.4) 3px,
                          rgba(255,255,255,0.4) 5px
                        )
                      `,
                    }}
                  />

                  <span className="truncate font-medium">
                    {source.label}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs tabular-nums text-muted-foreground/70">
                    {lastMonth.find((l) => l.key === source.key)?.bookings} last mo
                  </span>

                  <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                    {source.bookings}
                  </span>

                  <span className="w-11 rounded-full bg-muted/60 px-2 py-0.5 text-center text-[10px] font-bold tabular-nums text-muted-foreground">
                    {percentage}%
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}