"use client"

import {
  Building2Icon,
  DownloadIcon,
  EyeIcon,
  MoreHorizontalIcon,
  RefreshCwIcon,
} from "lucide-react"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardHeader,
} from "@workspace/ui/components/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

import { type Contact } from "../contacts-data"

// ---------------------------------------------------------------------------
// Shared header + menu — same pattern as every other card
// ---------------------------------------------------------------------------

function SectionHeader({
  icon: Icon,
  title,
}: {
  icon: React.ElementType
  title: string
}) {
  return (
    <CardHeader className="flex flex-row items-center justify-between">
      <div className="flex items-center gap-2">
        <Icon className="size-4 text-muted-foreground" />
        <p className="text-sm font-semibold">{title}</p>
      </div>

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
  )
}

// ---------------------------------------------------------------------------
// Stat row — label above value, divided, same rhythm as InfoRow but no icon
// ---------------------------------------------------------------------------

function StatRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="py-3 first:pt-0 last:pb-0">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Company Information
// ---------------------------------------------------------------------------

export function ContactCompanyCard({ contact }: { contact: Contact }) {
  return (
    <Card>
      <SectionHeader icon={Building2Icon} title="Rental Profile" />

      <CardContent className="divide-y">
        {/* Logo + name */}
        <div className="flex items-center gap-3 py-3 first:pt-0">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-violet-50">
            <Building2Icon className="size-5" />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {contact.company || "No employer"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Employer
            </p>
          </div>
        </div>

        {/* Description */}
        <StatRow label="Preferences">
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {contact.company ? `Works at ${contact.company}. Prefers compact and mid-size cars; pays by card with a refundable deposit.` : "No rental preferences have been added yet."}
          </p>
        </StatRow>

        {/* Key stats */}
        <div className="grid grid-cols-2 gap-x-4">
          <StatRow label="Customer since">
            <span className="text-sm font-medium">2022</span>
          </StatRow>

          <StatRow label="Total rentals">
            <span className="text-sm font-medium">14 rentals</span>
          </StatRow>

          <StatRow label="Preferred branch">
            <span className="text-sm font-medium">Downtown</span>
          </StatRow>

          <StatRow label="License class">
            <span className="text-sm font-medium">Class C</span>
          </StatRow>

          <StatRow label="Deposit status">
            <span className="text-sm font-medium">Held</span>
          </StatRow>
        </div>

        {/* Industry */}
        <StatRow label="Preferred vehicles">
          <div className="flex flex-wrap gap-1.5">
            <Badge
              variant="outline"
              className="rounded-md border-violet-200 bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-700 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-400"
            >Sedan</Badge>
            <Badge
              variant="outline"
              className="rounded-md border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400"
            >SUV</Badge>
            <Badge
              variant="outline"
              className="rounded-md border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-400"
            >Hybrid</Badge>
            <Badge
              variant="outline"
              className="rounded-md border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400"
            >Automatic</Badge>
          </div>
        </StatRow>

        {/* Keywords */}
        <StatRow label="Add-ons">
          <div className="flex flex-wrap gap-1.5">
            {[
              "GPS",
              "Child seat",
              "Full insurance",
              "Extra driver",
              "Unlimited km",
              "Roadside help",
              "2+",
            ].map((keyword) => (
              <Badge
                key={keyword}
                variant="outline"
                className="rounded-md px-2 py-0.5 text-xs font-normal text-muted-foreground"
              >
                {keyword}
              </Badge>
            ))}
          </div>
        </StatRow>
      </CardContent>
    </Card>
  )
}