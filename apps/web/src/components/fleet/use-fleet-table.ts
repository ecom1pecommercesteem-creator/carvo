"use client"

import * as React from "react"
import { useTable } from "@tanstack/react-table"

import { createFleetColumns, features } from "./fleet-columns"
import { saveCar, statusStyles, type Car, type CarStatus } from "./fleet-data"

export function useFleetTable(initialCars: Car[]) {
  const [data, setData] = React.useState<Car[]>(initialCars)

  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [deleteTargets, setDeleteTargets] = React.useState<Car[]>([])

  const [search, setSearch] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")

  const requestDelete = React.useCallback((car: Car) => {
    setDeleteTargets([car])
    setDialogOpen(true)
  }, [])

  // Add/edit sheet. Keeps the car after closing so the sheet can animate out;
  // bumping key remounts a fresh form.
  const [sheet, setSheet] = React.useState<{
    open: boolean
    key: number
    car: Car | null
  }>({ open: false, key: 0, car: null })

  const requestEdit = React.useCallback((car: Car) => {
    setSheet((s) => ({ open: true, key: s.key + 1, car }))
  }, [])

  // Details dialog. Keeps the car after closing so the dialog can animate out.
  const [details, setDetails] = React.useState<{
    open: boolean
    car: Car | null
  }>({ open: false, car: null })

  const requestView = React.useCallback((car: Car) => {
    setDetails({ open: true, car })
  }, [])

  const requestAdd = () =>
    setSheet((s) => ({ open: true, key: s.key + 1, car: null }))

  const handleSave = (car: Car) => {
    saveCar(car)
    setData((prev) =>
      prev.some((c) => c.id === car.id)
        ? prev.map((c) => (c.id === car.id ? car : c))
        : [car, ...prev]
    )
  }

  const changeStatus = (car: Car, status: CarStatus) => {
    const updated = { ...car, status }
    handleSave(updated)
    setDetails((d) => (d.car?.id === car.id ? { ...d, car: updated } : d))
  }

  const columns = React.useMemo(
    () => createFleetColumns(requestDelete, requestEdit),
    [requestDelete, requestEdit]
  )

  const table = useTable({
    key: "fleet-table",
    features,
    columns,
    data,
    getRowId: (row) => row.id,
    autoResetPageIndex: false,
    globalFilterFn: (row, _columnId, filterValue) => {
      const query = String(filterValue).toLowerCase().trim()
      const car = row.original

      return [
        car.make,
        car.model,
        car.plate,
        car.category,
        car.status,
        car.branch,
        car.fuel,
      ].some((value) => value.toLowerCase().includes(query))
    },
    initialState: {
      pagination: { pageIndex: 0, pageSize: 10 },
    },
  })

  const handleSearch = (value: string) => {
    setSearch(value)
    table.setGlobalFilter(value)
    table.setPageIndex(0)
  }

  const statusOptions = React.useMemo(
    () => Object.keys(statusStyles) as CarStatus[],
    []
  )

  const handleStatusChange = (value: string) => {
    setStatusFilter(value)
    table
      .getColumn("status")
      ?.setFilterValue(value === "all" ? undefined : value)
    table.setPageIndex(0)
  }

  const selectedRows = table.getSelectedRowModel().rows

  const requestBulkDelete = () => {
    setDeleteTargets(selectedRows.map((row) => row.original))
    setDialogOpen(true)
  }

  const confirmDelete = () => {
    const ids = new Set(deleteTargets.map((car) => car.id))

    setData((prev) => prev.filter((car) => !ids.has(car.id)))

    table.setRowSelection((prev) => {
      const next = { ...prev }
      ids.forEach((id) => delete next[id])
      return next
    })
  }

  // If the last rows on the last page are deleted, step back a page
  React.useEffect(() => {
    const { pageIndex } = table.atoms.pagination.get()
    const lastPage = Math.max(table.getPageCount() - 1, 0)
    if (pageIndex > lastPage) table.setPageIndex(lastPage)
  }, [data.length, table])

  const count = (s: CarStatus) => data.filter((c) => c.status === s).length

  return {
    table,
    totalCount: data.length,
    selectedCount: selectedRows.length,
    stats: {
      total: data.length,
      available: count("Available"),
      rented: count("Rented"),
      maintenance: count("Maintenance"),
    },
    requestBulkDelete,
    requestAdd,
    requestView,
    detailsState: {
      open: details.open,
      car: details.car,
      onOpenChange: (open: boolean) => setDetails((d) => ({ ...d, open })),
      onEdit: (car: Car) => {
        setDetails((d) => ({ ...d, open: false }))
        requestEdit(car)
      },
      onDelete: (car: Car) => {
        setDetails((d) => ({ ...d, open: false }))
        requestDelete(car)
      },
      onStatusChange: changeStatus,
    },
    sheetState: {
      open: sheet.open,
      key: sheet.key,
      car: sheet.car,
      onOpenChange: (open: boolean) => setSheet((s) => ({ ...s, open })),
      onSave: handleSave,
    },
    search,
    handleSearch,
    status: {
      value: statusFilter,
      options: statusOptions as string[],
      onChange: handleStatusChange,
    },
    dialog: {
      open: dialogOpen,
      onOpenChange: setDialogOpen,
      targets: deleteTargets,
      onConfirm: confirmDelete,
    },
  }
}

export type FleetTableInstance = ReturnType<typeof useFleetTable>["table"]
