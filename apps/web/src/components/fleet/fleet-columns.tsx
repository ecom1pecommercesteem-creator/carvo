"use client"

import type { ReactNode } from "react"
import {
  ArrowUpDownIcon,
  MoreHorizontalIcon,
  PencilIcon,
  TrashIcon,
} from "lucide-react"

import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  tableFeatures,
} from "@tanstack/react-table"

import { cn } from "@workspace/ui/lib/utils"

import { Button } from "@workspace/ui/components/button"
import { Badge } from "@workspace/ui/components/badge"
import { Checkbox } from "@workspace/ui/components/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

import { carPhoto, statusStyles, type Car } from "./fleet-data"

export const features = tableFeatures({
  rowSelectionFeature,
  rowSortingFeature,
  rowPaginationFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filteredRowModel: createFilteredRowModel(),
})

const columnHelper = createColumnHelper<typeof features, Car>()

// Sortable header button shared by every data column
const sortHeader =
  (label: string) =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ({ column }: { column: any }): ReactNode => (
    <button
      type="button"
      onClick={column.getToggleSortingHandler()}
      className="flex items-center gap-1.5"
    >
      {label}
      <ArrowUpDownIcon className="size-3.5" />
    </button>
  )

export const createFleetColumns = (
  onDelete: (car: Car) => void,
  onEdit: (car: Car) => void
) =>
  columnHelper.columns([
    columnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all rows"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
    }),

    columnHelper.accessor((row) => `${row.make} ${row.model}`, {
      id: "car",
      header: sortHeader("Car"),
      cell: ({ row }) => {
        const car = row.original

        return (
          <div className="flex items-center gap-2.5">
            <img
              src={carPhoto(car, 160)}
              alt={`${car.make} ${car.model}`}
              loading="lazy"
              className="h-12 w-20 shrink-0 rounded-md border bg-muted object-contain"
            />

            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {car.make} {car.model}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {car.plate} · {car.year}
              </p>
            </div>
          </div>
        )
      },
    }),

    columnHelper.accessor("category", {
      header: sortHeader("Category"),
      cell: ({ row }) => (
        <span className="text-sm">{row.original.category}</span>
      ),
    }),

    columnHelper.accessor("status", {
      header: sortHeader("Status"),
      cell: ({ row }) => (
        <Badge
          variant="outline"
          className={cn(
            "rounded-md px-2 py-0.5 text-xs font-medium",
            statusStyles[row.original.status]
          )}
        >
          {row.original.status}
        </Badge>
      ),
      // exact match, so the status tabs don't depend on the built-in registry
      filterFn: (row, columnId, filterValue) =>
        row.getValue(columnId) === filterValue,
    }),

    columnHelper.accessor("dailyRate", {
      header: sortHeader("Daily Rate"),
      cell: ({ row }) => (
        <span className="text-sm font-medium">${row.original.dailyRate}</span>
      ),
    }),

    columnHelper.accessor("mileage", {
      header: sortHeader("Mileage"),
      cell: ({ row }) => (
        <span className="text-sm">
          {row.original.mileage.toLocaleString("en-US")} km
        </span>
      ),
    }),

    columnHelper.accessor("fuel", {
      header: sortHeader("Fuel"),
      cell: ({ row }) => <span className="text-sm">{row.original.fuel}</span>,
    }),

    columnHelper.accessor("branch", {
      header: sortHeader("Branch"),
      cell: ({ row }) => <span className="text-sm">{row.original.branch}</span>,
    }),

    columnHelper.accessor("nextService", {
      header: sortHeader("Next Service"),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {row.original.nextService}
        </span>
      ),
    }),

    columnHelper.display({
      id: "actions",
      header: () => null,
      cell: ({ row }) => (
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

          <DropdownMenuContent align="end" className="w-40 rounded-xl p-2">
            <DropdownMenuItem
              className="gap-2"
              onClick={() => onEdit(row.original)}
            >
              <PencilIcon className="size-4" />
              <span>Edit</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              className="gap-2 text-red-600 focus:text-red-600"
              onClick={() => onDelete(row.original)}
            >
              <TrashIcon className="size-4" />
              <span>Delete</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    }),
  ])
