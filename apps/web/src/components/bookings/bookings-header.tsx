"use client"

import { DownloadIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

type BookingsHeaderProps = {
  selectedCount: number
  onDeleteSelected: () => void
  onNew: () => void
}

export function BookingsHeader({
  selectedCount,
  onDeleteSelected,
  onNew,
}: BookingsHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Bookings</h1>

        <p className="text-sm text-muted-foreground">
          Track every rental from reservation to return.
        </p>
      </div>

      <div className="flex items-center gap-2">
        {selectedCount > 0 && (
          <Button
            variant="destructive"
            className="gap-1.5"
            onClick={onDeleteSelected}
          >
            <Trash2Icon className="size-4" />
            Delete ({selectedCount})
          </Button>
        )}

        <Button variant="outline" className="gap-1.5">
          <DownloadIcon className="size-4" />
          Export
        </Button>

        <Button className="gap-1.5" onClick={onNew}>
          <PlusIcon className="size-4" />
          New Booking
        </Button>
      </div>
    </div>
  )
}
