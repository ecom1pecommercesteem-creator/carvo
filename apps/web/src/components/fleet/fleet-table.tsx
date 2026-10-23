"use client"

import { flexRender } from "@tanstack/react-table"
import { EmptyState } from "@/components/empty-state"

import { Button } from "@workspace/ui/components/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"

import { CarCard } from "./car-card"
import type { Car } from "./fleet-data"
import type { FleetTableInstance } from "./use-fleet-table"

type FleetTableProps = {
  table: FleetTableInstance
  totalCount: number
  onView: (car: Car) => void
  view: "table" | "cards"
}

export function FleetTable({ table, totalCount, onView, view }: FleetTableProps) {
  const selectedCount = table.getSelectedRowModel().rows.length

  return (
    <div className="overflow-hidden rounded-xl border">
      {view === "cards" ? (
        <div className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {table.getRowModel().rows.map((row) => (
            <CarCard key={row.id} car={row.original} onView={onView} />
          ))}

          {table.getRowModel().rows.length === 0 && (
            <div className="col-span-full">
              <EmptyState title="No cars found." />
            </div>
          )}
        </div>
      ) : (
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={
                    header.id === "select" || header.id === "actions"
                      ? "w-10"
                      : undefined
                  }
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                className="cursor-pointer"
                onClick={() => onView(row.original)}
              >
                {row.getAllCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    onClick={
                      cell.column.id === "select" || cell.column.id === "actions"
                        ? (e) => e.stopPropagation()
                        : undefined
                    }
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={table.getAllLeafColumns().length}
                className="p-0"
              >
                <EmptyState title="No cars found." />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      )}

      <div className="flex items-center justify-between border-t px-4 py-3">
        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">
            Page {table.atoms.pagination.get().pageIndex + 1} of{" "}
            {Math.max(table.getPageCount(), 1)}
          </div>

          <div className="text-sm text-muted-foreground">
            {selectedCount} of {totalCount} rows selected
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Rows per page</span>

            <Select
              value={String(table.atoms.pagination.get().pageSize)}
              onValueChange={(value) => {
                table.setPageSize(Number(value))
                table.setPageIndex(0)
              }}
            >
              <SelectTrigger className="h-8 w-[auto]">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>

          {table.getPageOptions().map((pageIndex) => {
            const isActive =
              table.atoms.pagination.get().pageIndex === pageIndex

            return (
              <Button
                key={pageIndex}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => table.setPageIndex(pageIndex)}
              >
                {pageIndex + 1}
              </Button>
            )
          })}

          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
