"use client"

import { DownloadIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

type FleetHeaderProps = {
  selectedCount: number
  onDeleteSelected: () => void
  onAdd: () => void
}

export function FleetHeader({
  selectedCount,
  onDeleteSelected,
  onAdd,
}: FleetHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Cars</h1>

        <p className="text-sm text-muted-foreground">
          Track every rental car, its availability, rates and service schedule.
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

        <Button className="gap-1.5" onClick={onAdd}>
          <PlusIcon className="size-4" />
          Add Car
        </Button>
      </div>
    </div>
  )
}
