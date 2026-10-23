import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Badge } from "@workspace/ui/components/badge"

import { formatK, getDashboardNumbers } from "./dashboard-stats"

const kpiDefs = [
  {
    title: "Active Rentals",
    change: "+12.8%",
    description: "vs. previous period",
    badgeClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400",
  },
  {
    title: "Available Cars",
    change: "+8.4%",
    description: "vs. previous period",
    badgeClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400",
  },
  {
    title: "Cars in Use",
    change: "+16.2%",
    description: "vs. previous period",
    badgeClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400",
  },
  {
    title: "Rental Revenue",
    change: "+11.7%",
    description: "vs. previous period",
    badgeClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400",
  },
]

export function DashboardKpi() {
  const n = getDashboardNumbers()
  const values = [
    String(n.activeRentals),
    String(n.available),
    `${n.inUsePercent}%`,
    formatK(n.revenue),
  ]

  return (
    <div className="grid grid-cols-12 gap-4">
      {kpiDefs.map((kpi, i) => {
        return (
          <Card
            key={kpi.title}
            className="relative col-span-12 overflow-hidden bg-card/80 backdrop-blur-sm bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px] sm:col-span-6 xl:col-span-3"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {kpi.title}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="text-xl font-semibold tracking-tight">
                {values[i]}
              </div>

              <div className="mt-2 flex items-center gap-1.5 text-xs">
                <Badge
                  variant="outline"
                  className={`rounded-md px-2 py-0.5 text-xs font-medium ${kpi.badgeClass}`}
                >
                  {kpi.change}
                </Badge>

                <span className="text-muted-foreground">
                  {kpi.description}
                </span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}