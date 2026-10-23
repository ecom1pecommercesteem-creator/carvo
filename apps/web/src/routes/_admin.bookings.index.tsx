import { createFileRoute } from "@tanstack/react-router"

import { BookingDetailsDialog } from "@/components/bookings/booking-details-dialog"
import { BookingSheet } from "@/components/bookings/booking-sheet"
import { bookings } from "@/components/bookings/bookings-data"
import { BookingsDeleteDialog } from "@/components/bookings/bookings-delete-dialog"
import { BookingsHeader } from "@/components/bookings/bookings-header"
import { BookingsStats } from "@/components/bookings/bookings-stats"
import { BookingsTable } from "@/components/bookings/bookings-table"
import { BookingsToolbar } from "@/components/bookings/bookings-toolbar"
import { useBookingsTable } from "@/components/bookings/use-bookings-table"

export const Route = createFileRoute("/_admin/bookings/")({
  component: BookingsPage,
})

function BookingsPage() {
  const {
    table,
    data,
    totalCount,
    selectedCount,
    requestBulkDelete,
    requestNew,
    requestView,
    detailsDialog,
    search,
    handleSearch,
    status,
    dialog,
    sheet,
  } = useBookingsTable(bookings)

  return (
    <div className="flex flex-1 flex-col gap-6">
      <BookingsHeader
        selectedCount={selectedCount}
        onDeleteSelected={requestBulkDelete}
        onNew={requestNew}
      />

      <BookingsStats bookings={data} />

      <BookingsToolbar
        search={search}
        onSearchChange={handleSearch}
        status={status}
      />

      <BookingsTable
        table={table}
        totalCount={totalCount}
        onView={requestView}
      />

      <BookingDetailsDialog {...detailsDialog} />

      <BookingSheet
        booking={sheet.booking}
        open={sheet.open}
        formKey={sheet.formKey}
        onOpenChange={sheet.onOpenChange}
        onSave={sheet.onSave}
      />

      <BookingsDeleteDialog
        open={dialog.open}
        onOpenChange={dialog.onOpenChange}
        targets={dialog.targets}
        onConfirm={dialog.onConfirm}
      />
    </div>
  )
}
