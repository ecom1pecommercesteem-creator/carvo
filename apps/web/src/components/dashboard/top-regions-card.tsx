"use client"

import {
  ArrowDownRightIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  EyeIcon,
  MapPinIcon,
  MoreHorizontalIcon,
  RefreshCwIcon,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@workspace/ui/components/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

// ---------------------------------------------------------------------------
// Data — top pickup locations by share of bookings
// ---------------------------------------------------------------------------

const locations = [
  { rank: 1, name: "Airport Terminal", share: 48, change: "+6%", trend: "up" as const },
  { rank: 2, name: "Downtown", share: 33, change: "+3%", trend: "up" as const },
  { rank: 3, name: "Central Station", share: 25, change: "-2%", trend: "down" as const },
  { rank: 4, name: "Hotel District", share: 17, change: "+4%", trend: "up" as const },
  { rank: 5, name: "City Mall", share: 14, change: "-1%", trend: "down" as const },
  { rank: 6, name: "University", share: 11, change: "+8%", trend: "up" as const },
  { rank: 7, name: "Seaport", share: 9, change: "+5%", trend: "up" as const },
  { rank: 8, name: "North Suburb", share: 7, change: "-3%", trend: "down" as const },
]

export function TopRegionsCard() {
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <p className="text-sm font-semibold">Top Pickup Locations</p>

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
  <DropdownMenuItem className="gap-2">
    <EyeIcon className="size-4" />
    <span>View Details</span>
  </DropdownMenuItem>

  <DropdownMenuItem className="gap-2">
    <DownloadIcon className="size-4" />
    <span>Export Data</span>
  </DropdownMenuItem>

  <DropdownMenuItem className="gap-2">
    <RefreshCwIcon className="size-4" />
    <span>Refresh</span>
  </DropdownMenuItem>
</DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="divide-y">
          {locations.map((location) => {
            const isUp = location.trend === "up"

            return (
              <div
                key={location.name}
                className="flex items-center justify-between py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-sm text-muted-foreground">
                    {location.rank}
                  </span>

                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border text-muted-foreground">
                    <MapPinIcon className="size-3" />
                  </span>

                  <p className="text-sm font-medium">{location.name}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">
                    {location.share}%
                  </span>
                  <span
                    className={cn(
                      "flex w-12 shrink-0 items-center justify-end gap-0.5 text-xs font-medium",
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
                    {location.change}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>

      <CardFooter className="border-t bg-background">
        <Button variant="outline" className="w-full gap-1.5">
          View more
          <ArrowRightIcon className="size-3.5" />
        </Button>
      </CardFooter>
    </Card>
  )
}