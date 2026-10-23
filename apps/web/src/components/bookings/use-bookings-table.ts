"use client"

import * as React from "react"
import { useTable } from "@tanstack/react-table"

import { createBookingsColumns, features } from "./bookings-columns"
import {
  bookingStatuses,
  removeBookings,
  saveBooking,
  type Booking,
  type BookingPayment,
  type BookingStatus,
} from "./bookings-data"

export function useBookingsTable(initialBookings: Booking[]) {
  const [data, setData] = React.useState<Booking[]>(() => [...initialBookings])

  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [deleteTargets, setDeleteTargets] = React.useState<Booking[]>([])

  const [search, setSearch] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")

  const requestDelete = React.useCallback((booking: Booking) => {
    setDeleteTargets([booking])
    setDialogOpen(true)
  }, [])

  // Create/edit sheet. Keeps the booking after closing so it can animate out;
  // bump `key` on open to remount a fresh form.
  const [sheet, setSheet] = React.useState<{
    open: boolean
    key: number
    booking: Booking | null
  }>({ open: false, key: 0, booking: null })

  const requestEdit = React.useCallback((booking: Booking) => {
    setSheet((s) => ({ open: true, key: s.key + 1, booking }))
  }, [])

  const requestNew = () =>
    setSheet((s) => ({ open: true, key: s.key + 1, booking: null }))

  const handleSave = (saved: Booking) => {
    saveBooking(saved)
    setData((prev) =>
      prev.some((b) => b.id === saved.id)
        ? prev.map((b) => (b.id === saved.id ? saved : b))
        : [saved, ...prev]
    )
  }

  // Details dialog. Keeps the booking after closing so the dialog can animate out.
  const [details, setDetails] = React.useState<{
    open: boolean
    booking: Booking | null
  }>({ open: false, booking: null })

  const requestView = React.useCallback((booking: Booking) => {
    setDetails({ open: true, booking })
  }, [])

  const change = (booking: Booking, changes: Partial<Booking>) => {
    const updated = { ...booking, ...changes }
    handleSave(updated)
    setDetails((d) => (d.booking?.id === booking.id ? { ...d, booking: updated } : d))
  }

  const columns = React.useMemo(
    () => createBookingsColumns(requestDelete, requestEdit, requestView),
    [requestDelete, requestEdit, requestView]
  )

  const table = useTable({
    key: "bookings-table",
    features,
    columns,
    data,
    getRowId: (row) => row.id,
    autoResetPageIndex: false,
    globalFilterFn: (row, _columnId, filterValue) => {
      const query = String(filterValue).toLowerCase().trim()
      const b = row.original

      return [
        b.id,
        b.customer,
        b.email,
        b.car,
        b.plate,
        b.pickupLocation,
        b.status,
        b.payment,
        b.agent,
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
    const ids = new Set(deleteTargets.map((b) => b.id))

    removeBookings(ids)
    setData((prev) => prev.filter((b) => !ids.has(b.id)))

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

  return {
    table,
    data,
    totalCount: data.length,
    selectedCount: selectedRows.length,
    requestBulkDelete,
    requestNew,
    requestView,
    detailsDialog: {
      open: details.open,
      booking: details.booking,
      onOpenChange: (open: boolean) => setDetails((d) => ({ ...d, open })),
      onEdit: (booking: Booking) => {
        setDetails((d) => ({ ...d, open: false }))
        requestEdit(booking)
      },
      onDelete: (booking: Booking) => {
        setDetails((d) => ({ ...d, open: false }))
        requestDelete(booking)
      },
      onStatusChange: (booking: Booking, status: BookingStatus) =>
        change(booking, { status }),
      onPaymentChange: (booking: Booking, payment: BookingPayment) =>
        change(booking, { payment }),
    },
    sheet: {
      open: sheet.open,
      formKey: sheet.key,
      booking: sheet.booking,
      onOpenChange: (open: boolean) => setSheet((s) => ({ ...s, open })),
      onSave: handleSave,
    },
    search,
    handleSearch,
    status: {
      value: statusFilter,
      options: bookingStatuses as string[],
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

export type BookingsTableInstance = ReturnType<typeof useBookingsTable>["table"]
