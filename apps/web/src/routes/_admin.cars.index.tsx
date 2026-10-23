import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"

import { fleet } from "@/components/fleet/fleet-data"
import { FleetHeader } from "@/components/fleet/fleet-header"
import { FleetStats } from "@/components/fleet/fleet-stats"
import { FleetTable } from "@/components/fleet/fleet-table"
import { FleetDeleteDialog } from "@/components/fleet/fleet-delete-dialog"
import { FleetToolbar } from "@/components/fleet/fleet-toolbar"
import { CarDetailsDialog } from "@/components/fleet/car-details-dialog"
import { AddCarSheet } from "@/components/fleet/add-car-sheet"
import { useFleetTable } from "@/components/fleet/use-fleet-table"

export const Route = createFileRoute("/_admin/cars/")({
  component: FleetPage,
})

function FleetPage() {
  const {
    table,
    totalCount,
    selectedCount,
    stats,
    requestBulkDelete,
    requestAdd,
    requestView,
    detailsState,
    search,
    handleSearch,
    status,
    dialog,
    sheetState,
  } = useFleetTable(fleet)
  const [view, setView] = useState<"table" | "cards">("cards")

  return (
    <div className="flex flex-1 flex-col gap-6">
      <FleetHeader
        selectedCount={selectedCount}
        onDeleteSelected={requestBulkDelete}
        onAdd={requestAdd}
      />

      <FleetStats stats={stats} />

      <FleetToolbar
        search={search}
        onSearchChange={handleSearch}
        status={status}
        view={view}
        onViewChange={setView}
      />

      <FleetTable
        table={table}
        totalCount={totalCount}
        onView={requestView}
        view={view}
      />

      <CarDetailsDialog {...detailsState} />

      <AddCarSheet
        key={sheetState.key}
        car={sheetState.car}
        open={sheetState.open}
        onOpenChange={sheetState.onOpenChange}
        onSave={sheetState.onSave}
      />

      <FleetDeleteDialog
        open={dialog.open}
        onOpenChange={dialog.onOpenChange}
        targets={dialog.targets}
        onConfirm={dialog.onConfirm}
      />
    </div>
  )
}
