"use client"

import type { ReactNode } from "react"
import {
  ArrowUpDownIcon,
  EyeIcon,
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

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Checkbox } from "@workspace/ui/components/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

import {
  avatarFor,
  formatUSD,
  initials,
  paymentStyles,
  statusStyles,
  type Booking,
} from "./bookings-data"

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

const columnHelper = createColumnHelper<typeof features, Booking>()

// Sortable header button, same markup as the leads columns
const sortHeader =
  (label: string) =>
  ({
    column,
  }: {
    column: {
      getToggleSortingHandler: () => ((e: unknown) => void) | undefined
    }
  }): ReactNode => (
    <button
      type="button"
      onClick={column.getToggleSortingHandler()}
      className="flex items-center gap-1.5"
    >
      {label}
      <ArrowUpDownIcon className="size-3.5" />
    </button>
  )

const exactMatch = (
  row: { getValue: (id: string) => unknown },
  columnId: string,
  filterValue: unknown
) => row.getValue(columnId) === filterValue

export const createBookingsColumns = (
  onDelete: (booking: Booking) => void,
  onEdit: (booking: Booking) => void,
  onView: (booking: Booking) => void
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

    columnHelper.accessor("id", {
      header: sortHeader("Booking"),

      cell: ({ row }) => {
        const b = row.original

        return (
          <div className="flex items-center gap-2.5">
            <Avatar className="size-8">
              <AvatarImage src={avatarFor(b.customer)} alt={b.customer} />
              <AvatarFallback className="text-xs">
                {initials(b.customer)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {b.id} · {b.customer}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {b.email}
              </p>
            </div>
          </div>
        )
      },
    }),

    columnHelper.accessor("car", {
      header: sortHeader("Car"),

      cell: ({ row }) => (
        <div>
          <p className="text-sm font-medium">{row.original.car}</p>
          <p className="text-xs text-muted-foreground">{row.original.plate}</p>
        </div>
      ),
    }),

    columnHelper.accessor((row) => Date.parse(row.pickupDate), {
      id: "pickup",
      header: sortHeader("Pickup"),

      cell: ({ row }) => (
        <div>
          <p className="text-sm">{row.original.pickupDate}</p>
          <p className="text-xs text-muted-foreground">
            {row.original.pickupLocation}
          </p>
        </div>
      ),
    }),

    columnHelper.accessor((row) => Date.parse(row.returnDate), {
      id: "return",
      header: sortHeader("Return"),

      cell: ({ row }) => (
        <span className="text-sm">{row.original.returnDate}</span>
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
      filterFn: exactMatch,
    }),

    columnHelper.accessor("payment", {
      header: sortHeader("Payment"),

      cell: ({ row }) => (
        <Badge
          variant="outline"
          className={cn(
            "rounded-md px-2 py-0.5 text-xs font-medium",
            paymentStyles[row.original.payment]
          )}
        >
          {row.original.payment}
        </Badge>
      ),
    }),

    columnHelper.accessor("total", {
      header: sortHeader("Total"),

      cell: ({ row }) => (
        <span className="text-sm font-medium">
          {formatUSD(row.original.total)}
        </span>
      ),
    }),

    columnHelper.accessor("agent", {
      header: sortHeader("Agent"),

      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Avatar className="size-6">
            <AvatarImage
              src={avatarFor(row.original.agent)}
              alt={row.original.agent}
            />
            <AvatarFallback className="text-[10px]">
              {initials(row.original.agent)}
            </AvatarFallback>
          </Avatar>

          <span className="text-sm">{row.original.agent}</span>
        </div>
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
              onClick={() => onView(row.original)}
            >
              <EyeIcon className="size-4" />
              <span>View</span>
            </DropdownMenuItem>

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
