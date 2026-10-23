"use client"

import { flexRender } from "@tanstack/react-table"
import { EmptyState } from "./empty-state"

// Phone layout for the table pages: every row becomes a card built from the same
// cells the table shows. The first data column is the title, "actions" sits top right.
// shortcut: rows are typed loosely and bulk-select is hidden on phones, use the table on a tablet or desktop.
const label = (id: string) =>
  id.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())

type TableCardsProps<T> = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  rows: any[]
  onView: (item: T) => void
  // column id -> label, for columns whose id is not a good label
  labels?: Record<string, string>
  empty: string
}

export function TableCards<T>({
  rows,
  onView,
  labels = {},
  empty,
}: TableCardsProps<T>) {
  if (rows.length === 0) {
    return (
      <EmptyState title={empty} />
    )
  }

  return (
    <div className="grid gap-3 p-3">
      {rows.map((row) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const cells = row.getAllCells() as any[]
        const title = cells.find(
          (c) => c.column.id !== "select" && c.column.id !== "actions"
        )
        const actions = cells.find((c) => c.column.id === "actions")
        const details = cells.filter(
          (c) =>
            c !== title && c.column.id !== "select" && c.column.id !== "actions"
        )

        return (
          <div
            key={row.id}
            role="button"
            tabIndex={0}
            onClick={() => onView(row.original)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.target === e.currentTarget)
                onView(row.original)
            }}
            className="cursor-pointer rounded-xl border bg-card p-3 text-left shadow-xs transition-colors hover:bg-muted/40"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                {flexRender(title.column.columnDef.cell, title.getContext())}
              </div>

              {actions && (
                <div onClick={(e) => e.stopPropagation()}>
                  {flexRender(
                    actions.column.columnDef.cell,
                    actions.getContext()
                  )}
                </div>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t pt-3">
              {details.map((cell) => (
                <div key={cell.id} className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    {labels[cell.column.id] ?? label(cell.column.id)}
                  </p>
                  <div className="mt-0.5 min-w-0 text-sm [&>*]:max-w-full [&>*]:truncate">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
