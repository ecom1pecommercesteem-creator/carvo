import {
  Car,
  CarFront,
  Gem,
  MoreHorizontal,
  Truck,
  Zap,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

import { Button } from "@workspace/ui/components/button"
import { bookings } from "../bookings/bookings-data"
import { fleet } from "../fleet/fleet-data"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

// -----------------------------------------------------------------------------
// Top Deals Data
// -----------------------------------------------------------------------------

const categoryIcons = {
  Economy: CarFront,
  Sedan: CarFront,
  SUV: Truck,
  Luxury: Gem,
  Sports: Car,
  Electric: Zap,
  Van: Truck,
} as const

// The five biggest bookings that are still open, taken from the Bookings page
function getTopOpen() {
  return bookings
    .filter((b) => b.status === "Reserved" || b.status === "Active" || b.status === "Overdue")
    .sort((a, b) => b.total - a.total)
    .slice(0, 5)
    .map((b) => {
      const car = fleet.find((c) => c.plate === b.plate)
      return {
        id: b.id,
        name: b.car,
        company: b.customer,
        stage: b.status,
        value: b.total,
        probability: b.payment === "Paid" ? 100 : b.payment === "Partial" ? 50 : 0,
        icon: car ? categoryIcons[car.category] : CarFront,
      }
    })
}

// -----------------------------------------------------------------------------
// Status Colors
// -----------------------------------------------------------------------------

const stageColors: Record<string, string> = {
  Reserved: "#38bdf8",
  Active: "#2dd4bf",
  Overdue: "#f43f5e",
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function TopDeals() {
  const topDeals = getTopOpen()

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>Top Open Bookings</CardTitle>

            <CardDescription className="mt-1">
              Largest rentals still in progress
            </CardDescription>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold tabular-nums text-muted-foreground">
              {topDeals.length} bookings
            </span>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    aria-label="Booking actions"
                  >
                    <MoreHorizontal className="size-4" />
                  </Button>
                }
              />

              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  View all bookings
                </DropdownMenuItem>

                <DropdownMenuItem>
                  Export bookings
                </DropdownMenuItem>

                <DropdownMenuItem>
                  Refresh data
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ul className="grid grid-cols-1 gap-2.5">
          {topDeals.map((deal) => {
            const DealIcon = deal.icon
            const stageColor =
              stageColors[deal.stage] ?? "#818cf8"

            return (
              <li
                key={deal.id}
                className="group relative flex items-center justify-between gap-4 rounded-lg border border-border/60 bg-card p-3 transition-all hover:border-border hover:bg-accent/40 hover:shadow-sm"
              >
                {/* Left Side */}
                <div className="flex min-w-0 items-center gap-3">
                  {/* Neutral Icon Box */}
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
                    <DealIcon className="size-4" />
                  </div>

                  {/* Deal Meta */}
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                      {deal.name}
                    </div>

                    <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="truncate font-medium">
                        {deal.company}
                      </span>

                      <span>•</span>

                      <span
                        className="inline-flex items-center rounded-sm px-1.5 py-0.5 text-[10px] font-semibold"
                        style={{
                          backgroundColor: `${stageColor}15`,
                          color: stageColor,
                        }}
                      >
                        {deal.stage}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side */}
                <div className="flex shrink-0 flex-col items-end">
                  <span className="text-sm font-bold tabular-nums text-foreground">
                    {formatCurrency(deal.value)}
                  </span>

                  <div className="mt-1 flex items-center gap-1.5">
                    <div className="h-1 w-16 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(0, deal.probability),
                          )}%`,
                          backgroundColor: stageColor,
                        }}
                      />
                    </div>

                    <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
                      {deal.probability}%
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}