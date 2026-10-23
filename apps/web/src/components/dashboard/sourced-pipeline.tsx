"use client"

import { ArrowDownRightIcon, ArrowUpRightIcon, MoreHorizontalIcon, EyeIcon,
  DownloadIcon,
  RefreshCwIcon, } from "lucide-react"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import { previousOf } from "../chart-compare"
import { formatK, getDashboardNumbers } from "./dashboard-stats"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

const channelShares = [
  { name: "Website", value: 41200, color: "var(--chart-1)", change: "+6%", trend: "up" as const },
  { name: "Referral", value: 21800, color: "var(--chart-2)", change: "+14%", trend: "up" as const },
  { name: "Walk-in", value: 15600, color: "var(--chart-3)", change: "-3%", trend: "down" as const },
  { name: "Corporate", value: 5600, color: "var(--chart-4)", change: "+2%", trend: "up" as const },
]


function DonutTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: { name: string; value: number; payload: { period: string } }[]
}) {
  if (!active || !payload?.length) return null
  const item = payload[0]
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 shadow-md">
      <p className="text-xs font-medium">
        {item.name} · {item.payload.period}
      </p>
      <p className="text-xs text-muted-foreground">{formatK(item.value)}</p>
    </div>
  )
}

type ChannelSlice = {
  name: string
  value: number
  color: string
  period: string
}

// One donut for one period; the centre shows that period's total
function ChannelDonut({
  data,
  title,
  muted,
}: {
  data: ChannelSlice[]
  title: string
  muted?: boolean
}) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative size-32 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={44}
              outerRadius={58}
              paddingAngle={3}
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                  fillOpacity={muted ? 0.45 : 1}
                />
              ))}
            </Pie>

            <Tooltip content={<DonutTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[10px] text-muted-foreground">Revenue</span>
          <span className="text-base font-semibold">{formatK(total)}</span>
        </div>
      </div>

      <p className="text-xs font-medium text-muted-foreground">{title}</p>
    </div>
  )
}

export function SourcedPipeline() {
  // The channel shares are split over the real revenue
  const revenue = getDashboardNumbers().revenue
  const rawTotal = channelShares.reduce((sum, item) => sum + item.value, 0)
  const sourced = channelShares.map((item) => ({
    ...item,
    value: Math.round((item.value / rawTotal) * revenue),
    period: "This month",
  }))
  // Inner ring: the same channels last month, undoing each channel's change %
  const previous = sourced.map((item, i) => ({
    ...item,
    value: Math.round(previousOf(item.value, parseFloat(item.change), i)),
    period: "Last month",
  }))
  const total = sourced.reduce((sum, item) => sum + item.value, 0)
  const topChannel = sourced.reduce((a, b) => (a.value > b.value ? a : b))

  return (
  <Card className="w-full">
    <CardContent>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Revenue by Channel</p>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-7 text-muted-foreground"
              />
            }
          >
            <MoreHorizontalIcon className="size-4" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-44 rounded-xl p-2">
            <DropdownMenuItem className="gap-2" onClick={() => {}}>
              <EyeIcon className="size-4" />
              <span>View Details</span>
            </DropdownMenuItem>

            <DropdownMenuItem className="gap-2" onClick={() => {}}>
              <DownloadIcon className="size-4" />
              <span>Export Data</span>
            </DropdownMenuItem>

            <DropdownMenuItem className="gap-2" onClick={() => {}}>
              <RefreshCwIcon className="size-4" />
              <span>Refresh</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

        <div className="mt-4 grid items-center gap-5 sm:grid-cols-[auto_1fr] sm:gap-6 2xl:grid-cols-[auto_1fr_auto]">
          {/* Two donuts: this month and last month */}
          <div className="flex items-start justify-center gap-4">
            <ChannelDonut data={sourced} title="This month" />
            <ChannelDonut data={previous} title="Last month" muted />
          </div>

          {/* Legend */}
          <div className="min-w-0 space-y-3">
            {sourced.map((item) => {
              const isUp = item.trend === "up"

              return (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />

                    <span className="text-sm">
                      {item.name}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="w-9 text-right text-sm font-medium text-muted-foreground">
                      {Math.round((item.value / total) * 100)}%
                    </span>

                    <span
                      className={cn(
                        "flex w-12 items-center justify-end gap-0.5 text-xs font-medium",
                        isUp
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400",
                      )}
                    >
                      {isUp ? (
                        <ArrowUpRightIcon className="size-3" />
                      ) : (
                        <ArrowDownRightIcon className="size-3" />
                      )}

                      {item.change}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Insight panel — desktop only */}
          <div className="hidden min-w-0 border-l pl-6 2xl:flex 2xl:flex-col 2xl:justify-center">
            <p className="text-xs text-muted-foreground">
              Top channel
            </p>

            <p className="mt-1 text-2xl font-semibold tracking-tight">
              {topChannel.name}
            </p>

            <p className="mt-1 max-w-[220px] text-xs leading-5 text-muted-foreground">
              {Math.round((topChannel.value / total) * 100)}% of rental
              revenue this period — up {topChannel.change} vs. last
              period.
            </p>
          </div>
        </div>
    </CardContent>
  </Card>
)
}