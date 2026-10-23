"use client"

import { LayoutGridIcon, ListIcon, SearchIcon } from "lucide-react"

import { Input } from "@workspace/ui/components/input"
import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"

type FleetToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
  status: {
    value: string
    options: string[]
    onChange: (value: string) => void
  }
  view: "table" | "cards"
  onViewChange: (view: "table" | "cards") => void
}

export function FleetToolbar({
  search,
  onSearchChange,
  status,
  view,
  onViewChange,
}: FleetToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="relative w-full sm:w-72">
        <SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder="Search cars..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-8 pl-8"
        />
      </div>

      <div className="flex max-w-full items-center gap-2">
        <div className="flex items-center gap-0.5 rounded-md border bg-muted/40 p-0.5">
          {(
            [
              { value: "cards", label: "Cards", icon: LayoutGridIcon },
              { value: "table", label: "Table", icon: ListIcon },
            ] as const
          ).map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => onViewChange(value)}
              aria-pressed={view === value}
              className={
                view === value
                  ? "flex items-center gap-1.5 rounded bg-background px-2.5 py-1 text-xs font-medium shadow-sm"
                  : "flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              }
            >
              <Icon className="size-3.5" />
              {label}
            </button>
          ))}
        </div>

        <Tabs
          value={status.value}
          onValueChange={(value) => status.onChange(String(value))}
        >
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>

            {status.options.map((option) => (
              <TabsTrigger key={option} value={option}>
                {option}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  )
}
